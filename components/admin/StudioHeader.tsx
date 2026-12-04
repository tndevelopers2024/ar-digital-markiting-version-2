"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { Brand } from "@/components/ui/Brand";

export function StudioHeader() {
  const pathname = usePathname();
  const isBlogs = pathname === "/admin" || pathname.startsWith("/admin/blogs");
  const isMedia = pathname.startsWith("/admin/media");
  const isSettings = pathname.startsWith("/admin/settings");

  return (
    <header className="cms-header">
      <div className="cms-header-inner">
        <Link href="/admin" className="cms-brand">
          <Brand />
          <span className="cms-badge">Admin studio</span>
        </Link>
        <nav aria-label="Editor navigation">
          <Link
            href="/admin"
            className={`cms-nav-link ${isBlogs ? "cms-nav-active" : ""}`}
            aria-current={isBlogs ? "page" : undefined}
          >
            Blog posts
          </Link>
          <Link
            href="/admin/media"
            className={`cms-nav-link ${isMedia ? "cms-nav-active" : ""}`}
            aria-current={isMedia ? "page" : undefined}
          >
            Media library
          </Link>
          <Link
            href="/admin/settings"
            className={`cms-nav-link ${isSettings ? "cms-nav-active" : ""}`}
            aria-current={isSettings ? "page" : undefined}
          >
            Site settings
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="cms-nav-link"
          >
            View site
          </a>
          <form action={logout} data-leaves-page>
            <button className="cms-signout">Sign out</button>
          </form>
        </nav>
      </div>
    </header>
  );
}
