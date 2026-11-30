import Link from "next/link";
import "ckeditor5/ckeditor5.css";
import "./admin-bento.css";
import AdminThemeControl from "@/app/components/admin/admin-theme-control";
import AdminTimezoneClock from "@/app/components/admin/admin-timezone-clock";

export default function AdminLayout({ children }) {
  return (
    <div className="portfolio-admin" data-admin-theme="light">
      <header className="admin-topbar">
        <Link href="/admin/dashboard" className="admin-topbar-brand">
          <span className="admin-brand-mark" aria-hidden="true">SM</span>
          <span>Portfolio Workspace</span>
        </Link>
        <div className="admin-topbar-actions">
          <AdminThemeControl />
          <AdminTimezoneClock />
          <Link href="/" className="admin-topbar-link admin-topbar-primary">View site <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      {children}
    </div>
  );
}
