import React from 'react'

export default function FooterApp() {
  return (
    <footer
  className="text-white pt-5 pb-4  mt-5"
  style={{ backgroundColor: "#37474f" }}
>
  <div className="container">
    <div className="row g-4">
      {/* Column 1: Brand & Social Media */}
      <div className="col-12 col-md-6 col-lg-4">
        <a
          className="text-white text-decoration-none fs-4 fw-normal d-flex align-items-center mb-3"
          href="#"
        >
          <i
            className="bi bi-clipboard-minus-fill me-2 fs-3"
            style={{ color: "#eeff41" }}
          />
          <span>Task Manager</span>
        </a>
        <p className="text-white-50 small mb-4">
          A smart, intuitive task management workspace built to help individuals
          and teams plan, prioritize, and achieve daily goals effortlessly.
        </p>
        <div className="d-flex gap-2">
          <a
            href="#"
            className="btn btn-sm rounded-circle text-dark"
            style={{ backgroundColor: "#eeff41" }}
            aria-label="Facebook"
          >
            <i className="bi bi-facebook" />
          </a>
          <a
            href="#"
            className="btn btn-sm rounded-circle text-dark"
            style={{ backgroundColor: "#eeff41" }}
            aria-label="Twitter X"
          >
            <i className="bi bi-twitter-x" />
          </a>
          <a
            href="#"
            className="btn btn-sm rounded-circle text-dark"
            style={{ backgroundColor: "#eeff41" }}
            aria-label="LinkedIn"
          >
            <i className="bi bi-linkedin" />
          </a>
          <a
            href="#"
            className="btn btn-sm rounded-circle text-dark"
            style={{ backgroundColor: "#eeff41" }}
            aria-label="GitHub"
          >
            <i className="bi bi-github" />
          </a>
        </div>
      </div>
      {/* Column 2: Task Navigation Links */}
      <div className="col-6 col-md-3 col-lg-2">
        <h6
          className="text-uppercase fw-bold mb-3"
          style={{ color: "#eeff41" }}
        >
          Task Actions
        </h6>
        <ul className="list-unstyled d-flex flex-column gap-2 small">
          <li>
            <a href="#add-task" className="text-white-50 text-decoration-none">
              <i className="bi bi-chevron-right me-1" />
              Add Task
            </a>
          </li>
          <li>
            <a
              href="#manage-task"
              className="text-white-50 text-decoration-none"
            >
              <i className="bi bi-chevron-right me-1" />
              Manage Task
            </a>
          </li>
          <li>
            <a
              href="#update-task"
              className="text-white-50 text-decoration-none"
            >
              <i className="bi bi-chevron-right me-1" />
              Update Task
            </a>
          </li>
          <li>
            <a
              href="#completed-tasks"
              className="text-white-50 text-decoration-none"
            >
              <i className="bi bi-chevron-right me-1" />
              Completed Tasks
            </a>
          </li>
        </ul>
      </div>
      {/* Column 3: Support & Legal */}
      <div className="col-6 col-md-3 col-lg-2">
        <h6
          className="text-uppercase fw-bold mb-3"
          style={{ color: "#eeff41" }}
        >
          Resources
        </h6>
        <ul className="list-unstyled d-flex flex-column gap-2 small">
          <li>
            <a href="#help" className="text-white-50 text-decoration-none">
              <i className="bi bi-chevron-right me-1" />
              Help Center
            </a>
          </li>
          <li>
            <a href="#guide" className="text-white-50 text-decoration-none">
              <i className="bi bi-chevron-right me-1" />
              User Guide
            </a>
          </li>
          <li>
            <a href="#privacy" className="text-white-50 text-decoration-none">
              <i className="bi bi-chevron-right me-1" />
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#terms" className="text-white-50 text-decoration-none">
              <i className="bi bi-chevron-right me-1" />
              Terms of Use
            </a>
          </li>
        </ul>
      </div>
      {/* Column 4: Contact Info & Newsletter */}
      <div className="col-12 col-md-12 col-lg-4">
        <h6
          className="text-uppercase fw-bold mb-3"
          style={{ color: "#eeff41" }}
        >
          Contact &amp; Updates
        </h6>
        <ul className="list-unstyled text-white-50 small d-flex flex-column gap-2 mb-3">
          <li>
            <i
              className="bi bi-geo-alt-fill me-2"
              style={{ color: "#eeff41" }}
            />
            101 Productivity Ave, Suite 400
          </li>
          <li>
            <i
              className="bi bi-envelope-fill me-2"
              style={{ color: "#eeff41" }}
            />
            support@taskmanagerapp.com
          </li>
          <li>
            <i
              className="bi bi-telephone-fill me-2"
              style={{ color: "#eeff41" }}
            />
            +1 (555) 234-5678
          </li>
          <li>
            <i className="bi bi-clock-fill me-2" style={{ color: "#eeff41" }} />
            Mon – Fri: 9:00 AM – 6:00 PM
          </li>
        </ul>
        {/* Newsletter Form */}
        <form className="input-group input-group-sm">
          <input
            type="email"
            className="form-control border-0"
            placeholder="Enter email for task tips"
            aria-label="Email address"
            required=""
          />
          <button
            className="btn text-dark fw-semibold px-3"
            type="submit"
            style={{ backgroundColor: "#eeff41" }}
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
    <hr className="border-secondary my-4" />
    {/* Bottom Copyright Bar */}
    <div className="row align-items-center small text-white-50">
      <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
        © 2026 <strong>Task Manager</strong>. All rights reserved.
      </div>
      <div className="col-md-6 text-center text-md-end">
        Built with <i className="bi bi-heart-fill text-danger mx-1" /> using
        Bootstrap 5
      </div>
    </div>
  </div>
</footer>

  )
}
