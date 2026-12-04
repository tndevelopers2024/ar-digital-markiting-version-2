import type { Metadata } from "next";
import "./editor.css";
export const metadata: Metadata = {
  title: "Content studio | AR Digital Marketing",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export const dynamic = "force-dynamic";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="cms-studio">
      {children}
    </main>
  );
}
