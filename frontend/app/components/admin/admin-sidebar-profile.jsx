"use client";
export default function AdminSidebarProfile({admin}) {
  const name = String(admin?.name || "Portfolio Admin");
  const initials = name.trim().split(/\s+/).slice(0,2).map(part => part[0]?.toUpperCase()).join("") || "PA";
  return <div className="admin-sidebar-profile">
    <span className="admin-profile-avatar" aria-hidden="true">{initials}</span>
    <h2>{name}</h2><p>{admin?.email || "Portfolio workspace"}</p>
    <span className="admin-profile-tag">● ADMIN WORKSPACE</span>
  </div>;
}
