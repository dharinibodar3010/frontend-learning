import React from 'react'
import AdminCountData from './AdminCountData'
export default function HeaderApp() {
  return (
   <header className="topbar">
  <button className="btn sidebar-toggle" id="sidebarToggle">
    <i className="bi bi-list" />
  </button>
  <div className="topbar-title">Dashboard</div>
  <div className="topbar-actions">
    <button className="btn icon-btn position-relative" title="Notifications">
      <i className="bi bi-bell" />
      <span className="notification-dot" />
    </button>
    <div className="vr mx-2" />
    <div className="admin-profile">
      <div className="avatar">A</div>
      <div className="d-none d-sm-block">
        <strong>Admin</strong>
        <small>Super Admin</small>
      </div>
      <i className="bi bi-chevron-down small ms-2" />
    </div>
  </div>
</header>

  )
}
