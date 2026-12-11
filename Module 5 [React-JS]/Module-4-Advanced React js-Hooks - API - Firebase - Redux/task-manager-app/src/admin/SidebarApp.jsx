import React from 'react'
import { Link } from 'react-router-dom'
import AdminCountData from './AdminCountData'
export default function SidebarApp() {
  return (
   <aside className="sidebar" id="sidebar">
  <a className="brand sidebar-brand" href="dashboard.html">
    <span className="brand-mark">
      <i className="bi bi-check2-square" />
    </span>
    <span>Task Manager</span>
  </a>
  <div className="sidebar-caption">MAIN MENU</div>
  <nav className="nav flex-column">
    <Link to="/admin-login/dashboard" className="nav-link active">
      <i className="bi bi-grid-1x2" /> Dashboard
    </Link>
    <Link to="/admin-login/admin-managetask" className="nav-link" href="tasks.html">
      <i className="bi bi-list-check" /> Manage Tasks
      <span className="nav-count bg-danger" id="taskNavCount">
        <AdminCountData className="text-danger" />
      </span>
    </Link>
    <Link to="/admin-login/admin-managefeedback" className="nav-link " href="feedback.html">
      <i className="bi bi-chat-left-text" /> Manage Feedback
    </Link>
    <Link to="/admin-login/admin-managereviews" className="nav-link " href="reviews.html">
      <i className="bi bi-star" /> Manage Reviews
    </Link>
  </nav>
  <div className="sidebar-bottom">
    <div className="support-card">
      <i className="bi bi-headset" />
      <strong>Need help?</strong>
      <small>Contact our support team.</small>
      <a href="mailto:support@taskmanagerapp.com">
        Get support <i className="bi bi-arrow-up-right" />
      </a>
    </div>
    <a className="nav-link logout-link" href="#" id="logoutBtn">
      <i className="bi bi-box-arrow-left" /> Logout
    </a>
  </div>
</aside>

  )
}
