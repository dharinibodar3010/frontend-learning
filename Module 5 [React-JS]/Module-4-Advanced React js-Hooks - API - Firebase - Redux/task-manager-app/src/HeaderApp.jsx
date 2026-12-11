import React from 'react'
import { data, Link } from 'react-router-dom'
import CountData from './CountData'
export default function HeaderApp() {
 
  return (
<nav
  className="navbar navbar-expand-lg shadow-sm py-2 px-3"
  style={{ backgroundColor: "#546e7a" }}
>
  <div className="container-fluid">
    {/* Brand Title & Icon (Left-aligned on all screen sizes) */}
    <Link
      to="/"
      className="navbar-brand text-white fs-3 fw-normal d-flex align-items-center"
    >
      <i className="bi bi-clipboard-minus-fill me-2 fs-2" />
      <span>Task Manager</span>
    </Link>

    {/* Hamburger Toggle Button on the right */}
    <button
      className="navbar-toggler border-0 rounded-1 shadow-sm p-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#taskManagerNavbar"
      aria-controls="taskManagerNavbar"
      aria-expanded="false"
      aria-label="Toggle navigation"
      style={{ backgroundColor: "#eeff41" }}
    >
      <span className="navbar-toggler-icon" />
    </button>

    {/* Collapsible Navigation Links */}
    <div
      className="collapse navbar-collapse justify-content-end"
      id="taskManagerNavbar"
    >
      <ul className="navbar-nav mt-3 mt-lg-0 gap-2 gap-lg-4">
        <li className="nav-item">
          <Link to="/add-task" className="nav-link text-white fw-medium">
            Add Task
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/manage-task" className="nav-link text-white fw-medium">
            Manage Task
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/edit-task" className="nav-link text-white fw-medium">
            Update Task
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/manage-task" className="nav-link text-white fw-medium">
            Total Task <span className="badge bg-danger rounded-circle p-1"> 
            <CountData  />
            </span>
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
  )
}
