import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { servicePages } from "../../lib/config";
import { blogPosts } from "../../lib/blog-data";

const routes = ["/", "/about", "/services", "/portfolio", "/team", "/blogs", "/contact", "/privacy-policy", "/terms-and-conditions",
  ...servicePages.map(service => "/services/" + service.slug),
  ...["content-marketing", "performance-marketing", "social-media-marketing", "search-engine-optimisation"].map(slug => "/services/" + slug),
  ...blogPosts.map(post => "/blogs/" + post.slug),
];

async function prepare(page: Page, suppressPopup = true) {
  await page.addInitScript(suppress => {
    sessionStorage.setItem("ar-intro", "seen");
    if (suppress) sessionStorage.setItem("project-popup-seen", "1");
  }, suppressPopup);
}

async function scan(page: Page) {
  return new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
}

test.beforeEach(async ({ page }) => prepare(page));

for (const route of routes) {
  test(`render and accessibility ${route}`, async ({ page, browserName }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    const failedResponses: string[] = [];
    page.on("response", response => { if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`); });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    // Exercise lazy images and reveal animations throughout the entire page.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise(resolve => setTimeout(resolve, 25));
      }
      // Scroll horizontal reduced-motion galleries as well as the vertical page.
      for (const image of Array.from(document.images).filter(image => image.getClientRects().length > 0 && !image.complete)) {
        image.scrollIntoView({ block: "center", inline: "center" });
        await new Promise(resolve => setTimeout(resolve, 30));
      }
      await Promise.race([
        Promise.all(Array.from(document.images).filter(image => image.getClientRects().length > 0).map(image => image.decode().catch(() => undefined))),
        new Promise(resolve => setTimeout(resolve, 5000)),
      ]);
    });
    const brokenImages = await page.locator("img").evaluateAll(images => images.filter(image => image instanceof HTMLImageElement && image.getClientRects().length > 0 && (!image.complete || image.naturalWidth === 0)).map(image => image.getAttribute("src")));
    expect(brokenImages, "Images must decode").toEqual([]);
    const overflow = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
    expect(overflow.document, "No horizontal page overflow").toBeLessThanOrEqual(overflow.viewport + 1);
    expect(errors, "No browser runtime or console errors").toEqual([]);
    expect(failedResponses, "No failed assets or requests").toEqual([]);
    await page.evaluate(() => scrollTo(0, 0));
    if (browserName === "chromium") {
      const result = await scan(page);
      await testInfo.attach("accessibility", { body: JSON.stringify(result.violations, null, 2), contentType: "application/json" });
      expect(result.violations.map(rule => ({ id: rule.id, nodes: rule.nodes.map(node => ({ target: node.target, summary: node.failureSummary })) })), "WCAG A/AA violations").toEqual([]);
    }
    if (["/", "/about", "/services", "/services/web-development", "/portfolio", "/contact"].includes(route)) {
      await page.screenshot({ path: testInfo.outputPath("page.png"), fullPage: true });
    }
  });
}

test("navigation, services menu, Escape, and browser history", async ({ page, isMobile }) => {
  await page.goto("/about");
  if (isMobile) {
    const toggle = page.getByRole("button", { name: "Open menu", exact: true });
    await toggle.click();
    await expect(page.locator("#mobile-navigation-menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#mobile-navigation-menu")).toHaveCount(0);
    await toggle.click();
    await page.locator("#mobile-navigation-menu summary").click();
    await page.locator("#mobile-navigation-menu").getByRole("link", { name: "Website Design & Development", exact: true }).click();
  } else {
    const toggle = page.getByRole("button", { name: "Toggle services menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#desktop-services-menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#desktop-services-menu")).toHaveCount(0);
    await page.keyboard.press("Enter");
    await page.locator("#desktop-services-menu").getByRole("link", { name: "Website Design & Development", exact: true }).click();
  }
  await expect(page).toHaveURL(/\/services\/web-development$/);
  await expect(page.locator("h1")).toHaveText("Web Development");
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("h1")).toContainText("About");
});

test("portfolio filtering and modal keyboard focus", async ({ page, browserName }) => {
  await page.goto("/portfolio");
  const group = page.getByRole("group", { name: "Filter portfolio concepts" });
  await expect(page.getByRole("button", { name: /^Explore / })).toHaveCount(15);
  for (const category of ["Websites", "Mobile apps", "Brand & design", "Search", "Marketing"]) {
    const button = group.getByRole("button", { name: new RegExp(`^${category}`) });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: /^Explore / })).toHaveCount(3);
  }
  const trigger = page.getByRole("button", { name: /^Explore / }).first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close concept" })).toBeFocused();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate(element => document.activeElement === document.body || element.contains(document.activeElement))).toBe(true);
  }
  if (browserName === "chromium") expect((await scan(page)).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await group.getByRole("button", { name: /^All concepts/ }).click();
  await expect(page.getByRole("button", { name: /^Explore / })).toHaveCount(15);
});

for (const route of ["/contact", "/portfolio"]) {
  test(`contact form validation, failure recovery, and success ${route}`, async ({ page }) => {
    await page.goto(route);
    const form = page.locator("form.contact-form");
    await form.getByRole("button", { name: "Send enquiry" }).click();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(5);
    await expect(form.getByLabel("Your name")).toBeFocused();
    const message = "Local automated QA enquiry. This is intercepted and must not be delivered.";
    await form.getByLabel("Your name").fill("QA Example");
    await form.getByLabel("Email address").fill("qa@example.invalid");
    await form.getByLabel("What can we help with?").selectOption({ label: "Not sure yet" });
    await form.getByLabel("A little about your project").fill(message);
    await form.getByLabel(/I agree to the Privacy Policy/).check();
    let submissions = 0;
    await page.route("**/api/enquiries", async route => {
      submissions++;
      const body = route.request().postDataJSON();
      expect(body.kind).toBe("contact");
      expect(body.data.email).toBe("qa@example.invalid");
      expect(body.data.consent).toBe(true);
      await route.fulfill({ status: submissions === 1 ? 503 : 200, json: { message: submissions === 1 ? "QA receiver unavailable. Try again." : "Your enquiry has been received." } });
    });
    await form.getByRole("button", { name: "Send enquiry" }).click();
    await expect(form.getByRole("alert")).toContainText("QA receiver unavailable");
    await expect(form.getByLabel("A little about your project")).toHaveValue(message);
    await expect(form.getByRole("button", { name: "Send enquiry" })).toBeEnabled();
    await form.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator(".contact-success")).toBeFocused();
    await expect(page.locator(".contact-success")).toContainText("Thank you for your enquiry");
    await page.getByRole("button", { name: "Try another enquiry" }).click();
    await expect(form.getByLabel("Your name")).toBeFocused();
    await expect(form.getByLabel("Your name")).toHaveValue("");
    expect(submissions).toBe(2);
  });
}

test("homepage shows the revised marketing content and contact path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Digital Marketing Solutions for your Growth" })).toBeVisible();
  await expect(page.locator("#services .service-card h3")).toHaveCount(6);
  await expect(page.locator("#services .service-tagline")).toHaveCount(0);
  await expect(page.locator("#services .card-action").filter({ hasText: "Explore service" })).toHaveCount(6);
  await expect(page.getByRole("heading", { name: /Big ambitions/ })).toHaveCount(0);

  const reasons = page.locator("#why-us");
  await expect(reasons.getByRole("heading", { name: "Why Choose AR Digital?" })).toBeVisible();
  await expect(reasons.getByRole("heading", { level: 3 })).toHaveCount(5);
  await expect(reasons.getByRole("table")).toHaveCount(0);
  await expect(page.locator("#work, #audit, a[href$='#audit']")).toHaveCount(0);
  await expect(page.locator("#testimonials").getByText("Preview review", { exact: true }).first()).toBeVisible();
  await expect(page.locator("#testimonials").getByText("Preview content:", { exact: false })).toHaveCount(0);

  const faq = page.locator("#faq");
  const questions = faq.locator("details");
  await expect(questions).toHaveCount(7);
  await expect(questions.filter({ hasText: "Can we start with just one service?" })).toContainText("We offer individual digital marketing services");
  await faq.getByRole("link", { name: "Let’s talk it through" }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("FAQ keyboard activation and reviews pause control", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const faq = page.locator("#faq details").first();
  await faq.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(faq).toHaveAttribute("open", "");
  await expect(faq.locator(".accordion-answer")).toBeVisible();
  await page.keyboard.press("Space");
  await expect(faq).not.toHaveAttribute("open");
  const pause = page.getByRole("button", { name: "Pause reviews", exact: true });
  await pause.click();
  await expect(page.getByRole("button", { name: "Resume reviews" })).toHaveAttribute("aria-pressed", "true");
});

test("skip link moves keyboard navigation into main content", async ({ page, browserName }) => {
  await page.goto("/about");
  // WebKit follows Safari's default: Option+Tab includes links in keyboard navigation.
  const tabKey = browserName === "webkit" ? "Alt+Tab" : "Tab";
  await page.keyboard.press(tabKey);
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press(tabKey);
  expect(await page.locator("main").evaluate(element => element.contains(document.activeElement))).toBe(true);
});

test("404 recovery", async ({ page }) => {
  const response = await page.goto("/qa-missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("back");
  await page.getByRole("link", { name: /home/i }).first().click();
  await expect(page).toHaveURL("/");
});

test("normal-motion homepage scroll popup and focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => sessionStorage.removeItem("project-popup-seen"));
  await page.goto("/");
  const target = page.locator("#insights");
  await target.scrollIntoViewIfNeeded();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close popup" })).toBeFocused();
  await dialog.getByRole("button", { name: "Send enquiry" }).click();
  await expect(dialog.locator('[aria-invalid="true"]')).toHaveCount(4);
  await dialog.getByLabel("Your name").fill("QA Example");
  await dialog.getByLabel("Email address").fill("qa@example.invalid");
  const message = "A local popup test. This enquiry must not be delivered.";
  await dialog.getByLabel("What do you have in mind?").fill(message);
  await dialog.getByLabel(/I agree to the Privacy Policy/).check();
  await page.route("**/api/enquiries", route => route.fulfill({ status: 503, json: { message: "QA receiver unavailable." } }));
  await dialog.getByRole("button", { name: "Send enquiry" }).click();
  await expect(dialog.getByRole("alert")).toContainText("QA receiver unavailable");
  await expect(dialog.getByLabel("What do you have in mind?")).toHaveValue(message);
  await page.unroute("**/api/enquiries");
  await page.route("**/api/enquiries", route => route.fulfill({ status: 200, json: { message: "Your enquiry has been received." } }));
  await dialog.getByRole("button", { name: "Send enquiry" }).click();
  await expect(dialog.getByRole("status")).toBeFocused();
  await expect(dialog.getByRole("status")).toContainText("Your enquiry has been received");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await target.scrollIntoViewIfNeeded();
  await expect(dialog).not.toBeVisible();
});

for (const width of [320, 375, 768, 1024, 1920]) {
  test(`responsive boundaries ${width}px`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium");
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/services", "/portfolio", "/contact"]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width + 1);
      const toggle = page.getByRole("button", { name: "Open menu", exact: true });
      if (width < 1200) {
        await toggle.click();
        await expect(page.locator("#mobile-navigation-menu")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `menu ${route}`).toBeLessThanOrEqual(width + 1);
        await page.keyboard.press("Escape");
      }
    }
  });
}

test("hero presents the agency, its services and a contact path", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#hero");
  await expect(hero.getByRole("heading", { level: 1 })).toContainText("Digital marketing");
  const action = hero.getByRole("link", { name: "Explore services" });
  await expect(action).toHaveAttribute("href", "#services");
  await expect(hero.getByRole("link", { name: "Talk to our team" })).toHaveAttribute("href", "/contact");
  await expect(hero.getByRole("link")).toHaveCount(2);
  await action.click();
  await expect(page).toHaveURL(/#services$/);
});


test("industry showcase selection updates the feature", async ({ page }, testInfo) => {
  await page.goto("/");
  const industries = page.locator("#industries");
  await industries.scrollIntoViewIfNeeded();
  const healthcare = industries.getByRole("button", { name: /Healthcare & Wellness/ });
  await healthcare.click();
  await expect(healthcare).toHaveAttribute("aria-pressed", "true");
  await expect(industries.getByRole("heading", { name: "Make the first step feel easier." })).toBeVisible();
  await expect(industries.getByRole("img", { name: "Bright reception area inside a healthcare facility" })).toBeVisible();
  const education = industries.getByRole("button", { name: /Education & Training/ });
  await education.focus();
  await page.keyboard.press("Enter");
  await expect(education).toHaveAttribute("aria-pressed", "true");
  await expect(healthcare).toHaveAttribute("aria-pressed", "false");
  await expect(industries.getByRole("heading", { name: "Turn curiosity into a new chapter." })).toBeVisible();
  await industries.screenshot({ path: testInfo.outputPath("industries.png") });
  await industries.getByRole("link", { name: "Let’s talk about your business" }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("brand intro plays once per visit, skips, and respects reduced motion", async ({ browser }, testInfo) => {
  // Fresh contexts: the shared prepare() step marks the intro as already seen.
  const visit = async (reducedMotion: "reduce" | "no-preference") => {
    const context = await browser.newContext({ baseURL: testInfo.project.use.baseURL, reducedMotion });
    const page = await context.newPage();
    await page.addInitScript(() => sessionStorage.setItem("project-popup-seen", "1"));
    return { context, page, intro: page.getByTestId("brand-preloader") };
  };

  const first = await visit("no-preference");
  await first.page.goto("/contact", { waitUntil: "domcontentloaded" });
  await expect(first.intro).toBeVisible();
  await first.page.screenshot({ path: testInfo.outputPath("preloader.png") });
  await expect(first.intro).toBeHidden({ timeout: 5000 });
  await first.page.getByRole("link", { name: "Find out how we can help", exact: true }).click();
  await expect(first.page).toHaveURL(/\/services$/);
  await first.page.waitForTimeout(1500);
  await expect(first.intro).toBeHidden();
  await first.page.reload({ waitUntil: "load" });
  await first.page.waitForTimeout(1500);
  await expect(first.intro).toBeHidden();
  await first.context.close();

  const skipped = await visit("no-preference");
  await skipped.page.goto("/contact", { waitUntil: "domcontentloaded" });
  await expect(skipped.intro).toBeVisible();
  await skipped.intro.getByRole("button", { name: "Skip intro" }).click();
  await expect(skipped.intro).toBeHidden();
  await skipped.context.close();

  const reduced = await visit("reduce");
  await reduced.page.goto("/contact", { waitUntil: "load" });
  await reduced.page.waitForTimeout(1500);
  await expect(reduced.intro).toBeHidden();
  await reduced.context.close();
});
