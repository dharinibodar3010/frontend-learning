import React from 'react'

export default function ContentApp() {
  return (
    <section className="container py-5 shadow mt-5">
  <div className="row align-items-center g-5 py-lg-4 p-5">
    {/* FIRST GRID: Animated GIF Display */}
    <div className="col-12 col-lg-6 text-center animate__animated animate__fadeInLeft">
      <div className="p-3 bg-white rounded-4 shadow-sm border">
        {/* Replace the src below with your own local .gif file (e.g., "assets/task-animation.gif") */}
        <img
          src="https://i.pinimg.com/originals/d2/6c/86/d26c86854a03d2f645437d05b4d6acd6.gif"
          alt="Task Management Workflow GIF"
          className="img-fluid rounded-3 w-100"
          style={{ maxHeight: 380, objectFit: "cover" }}
        />
      </div>
    </div>
    {/* SECOND GRID: Animated Content */}
    <div className="col-12 col-lg-6 animate__animated animate__fadeInRight">
      <span
        className="badge text-dark fw-semibold px-3 py-2 mb-3 shadow-sm"
        style={{ backgroundColor: "#eeff41" }}
      >
        <i className="bi bi-lightning-charge-fill me-1" /> Boost Your
        Productivity
      </span>
      <h1 className="display-5 fw-bold text-dark mb-3">
        Organize, Track &amp; Complete Your Daily Tasks
      </h1>
      <p className="lead text-secondary mb-4">
        Streamline your workflow with our simple Task Manager. Create new to-dos
        in seconds, monitor ongoing progress, and update priorities seamlessly
        from any device.
      </p>
      {/* Feature Highlights */}
      <div className="row g-3 mb-4">
        <div className="col-sm-4">
          <div
            className="p-3 bg-white rounded-3 shadow-sm border-start border-4"
            style={{ borderColor: "#546e7a !important" }}
          >
            <i
              className="bi bi-plus-circle-fill fs-4 mb-1 d-block"
              style={{ color: "#546e7a" }}
            />
            <h6 className="fw-bold mb-0">Add Task</h6>
            <small className="text-muted">Quick task entry</small>
          </div>
        </div>
        <div className="col-sm-4">
          <div
            className="p-3 bg-white rounded-3 shadow-sm border-start border-4"
            style={{ borderColor: "#546e7a !important" }}
          >
            <i
              className="bi bi-kanban-fill fs-4 mb-1 d-block"
              style={{ color: "#546e7a" }}
            />
            <h6 className="fw-bold mb-0">Manage Task</h6>
            <small className="text-muted">Track every status</small>
          </div>
        </div>
        <div className="col-sm-4">
          <div
            className="p-3 bg-white rounded-3 shadow-sm border-start border-4"
            style={{ borderColor: "#546e7a !important" }}
          >
            <i
              className="bi bi-pencil-square fs-4 mb-1 d-block"
              style={{ color: "#546e7a" }}
            />
            <h6 className="fw-bold mb-0">Update Task</h6>
            <small className="text-muted">Edit on the fly</small>
          </div>
        </div>
      </div>
      {/* Action Buttons matching Navbar Theme */}
      <div className="d-flex flex-wrap gap-3">
        <a
          href="#add-task"
          className="btn btn-lg text-white px-4 shadow-sm"
          style={{ backgroundColor: "#546e7a" }}
        >
          <i className="bi bi-plus-lg me-1" /> Get Started
        </a>
        <a
          href="#manage-task"
          className="btn btn-lg text-dark fw-semibold px-4 shadow-sm"
          style={{ backgroundColor: "#eeff41" }}
        >
          View Tasks
        </a>
      </div>
    </div>
  </div>
</section>

  )
}
