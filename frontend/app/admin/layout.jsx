import Link from "next/link";
import "ckeditor5/ckeditor5.css";
import "./admin-bento.css";
import AdminThemeControl from "@/app/components/admin/admin-theme-control";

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
          <Link href="/admin/linkedin-posts" className="admin-topbar-link">LinkedIn Posts</Link>
          <Link href="/" className="admin-topbar-link">View site</Link>
        </div>
      </header>
      {children}
    </div>
  );
}
