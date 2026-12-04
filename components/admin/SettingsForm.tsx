"use client";
import { useState, useTransition } from "react";
import type { SiteSettings } from "@/lib/cms/settings";
import { updateSiteSettings } from "@/app/admin/settings/actions";
import { useLeaveWarning } from "./useLeaveWarning";

export function SettingsForm({
  initial,
  defaults,
  statusInfo,
}: {
  initial: SiteSettings;
  defaults: SiteSettings;
  statusInfo: {
    siteUrl: string;
    indexable: boolean;
    enquiriesReady: boolean;
  };
}) {
  const [form, setForm] = useState<SiteSettings>(initial);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  useLeaveWarning(dirty);

  function patch(values: Partial<SiteSettings>) {
    setForm((current) => ({ ...current, ...values }));
    setDirty(true);
    setNotice("");
    setError("");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    start(async () => {
      setError("");
      setNotice("");
      const result = await updateSiteSettings(form);
      if (result.error) {
        setError(result.error);
        return;
      }
      setDirty(false);
      setNotice("Site settings saved and live.");
    });
  }

  function restoreDefaults() {
    setForm(defaults);
    setDirty(true);
    setNotice("Defaults loaded. Save settings to apply.");
    setError("");
  }

  return (
    <form onSubmit={submit}>
      <div className="cms-titlebar">
        <div>
          <h1>Site settings</h1>
          <p className="cms-subtitle">
            Manage contact details, WhatsApp button, office address, and social
            links across the website.
          </p>
        </div>
        <span>{dirty ? "Unsaved changes" : "Live"}</span>
      </div>

      <fieldset className="cms-editor" disabled={pending} inert={pending}>
        <div className="cms-stack">
          <section className="cms-paper">
            <h2>Contact &amp; office address</h2>
            <div className="cms-field-grid">
              <label>
                Business email
                <input
                  type="email"
                  spellCheck={false}
                  placeholder="hello@your-domain.com"
                  value={form.email}
                  onChange={(e) => patch({ email: e.target.value })}
                />
              </label>
              <label>
                Office section label
                <input
                  value={form.addressLabel}
                  onChange={(e) => patch({ addressLabel: e.target.value })}
                />
              </label>
            </div>
            <label>
              Address line 1
              <input
                value={form.line1}
                onChange={(e) => patch({ line1: e.target.value })}
              />
            </label>
            <div className="cms-field-grid">
              <label>
                Address line 2
                <input
                  value={form.line2}
                  onChange={(e) => patch({ line2: e.target.value })}
                />
              </label>
              <label>
                City &amp; country
                <input
                  value={form.city}
                  onChange={(e) => patch({ city: e.target.value })}
                />
              </label>
            </div>
          </section>

          <section className="cms-paper">
            <h2>Phones &amp; WhatsApp</h2>
            <div className="cms-field-grid">
              <label>
                Primary phone label
                <input
                  value={form.dubaiLabel}
                  onChange={(e) => patch({ dubaiLabel: e.target.value })}
                />
              </label>
              <label>
                Primary phone number
                <input
                  type="tel"
                  inputMode="tel"
                  value={form.dubaiPhone}
                  onChange={(e) => patch({ dubaiPhone: e.target.value })}
                />
              </label>
              <label>
                Secondary phone label
                <input
                  value={form.indiaLabel}
                  onChange={(e) => patch({ indiaLabel: e.target.value })}
                />
              </label>
              <label>
                Secondary phone number
                <input
                  type="tel"
                  inputMode="tel"
                  value={form.indiaPhone}
                  onChange={(e) => patch({ indiaPhone: e.target.value })}
                />
              </label>
              <label>
                WhatsApp label
                <input
                  value={form.whatsappLabel}
                  onChange={(e) => patch({ whatsappLabel: e.target.value })}
                />
              </label>
              <label>
                WhatsApp number (with country code)
                <input
                  type="tel"
                  inputMode="tel"
                  value={form.whatsappPhone}
                  onChange={(e) => patch({ whatsappPhone: e.target.value })}
                />
              </label>
            </div>
          </section>

          <section className="cms-paper">
            <h2>Social profiles</h2>
            <div className="cms-field-grid">
              <label>
                Instagram URL
                <input
                  type="url"
                  spellCheck={false}
                  placeholder="https://instagram.com/…"
                  value={form.instagramUrl}
                  onChange={(e) => patch({ instagramUrl: e.target.value })}
                />
              </label>
              <label>
                LinkedIn URL
                <input
                  type="url"
                  spellCheck={false}
                  placeholder="https://linkedin.com/company/…"
                  value={form.linkedinUrl}
                  onChange={(e) => patch({ linkedinUrl: e.target.value })}
                />
              </label>
              <label>
                Behance URL
                <input
                  type="url"
                  spellCheck={false}
                  placeholder="https://behance.net/…"
                  value={form.behanceUrl}
                  onChange={(e) => patch({ behanceUrl: e.target.value })}
                />
              </label>
            </div>
          </section>
        </div>

        <aside className="cms-side">
          <section>
            <h2>Publish settings</h2>
            <div className="cms-actions-stack">
              <button className="cms-primary" type="submit">
                {pending ? "Saving…" : "Save settings"}
              </button>
              <button type="button" onClick={restoreDefaults}>
                Restore defaults
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
            {!error && notice && (
              <p role="status" aria-live="polite">
                {notice}
              </p>
            )}
          </section>

          <section>
            <h2>Site status</h2>
            <dl className="cms-status-list">
              <div>
                <dt>Canonical URL</dt>
                <dd>{statusInfo.siteUrl}</dd>
              </div>
              <div>
                <dt>Search indexing</dt>
                <dd>{statusInfo.indexable ? "Enabled" : "Staging (noindex)"}</dd>
              </div>
              <div>
                <dt>Enquiry webhook</dt>
                <dd>
                  {statusInfo.enquiriesReady ? "Configured" : "Not configured"}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </fieldset>
    </form>
  );
}
