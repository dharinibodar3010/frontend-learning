import React from 'react'
export default function AdminLogin() {
  return (
    <main className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
  <div className="login-card row g-0 overflow-hidden">
    <section className="col-lg-6 login-intro d-none d-lg-flex flex-column justify-content-between p-5">
      <div className="brand">
        <span className="brand-mark">
          <i className="bi bi-check2-square" />
        </span>{" "}
        Task Manager
      </div>
      <div>
        <span className="lime-label">ADMIN WORKSPACE</span>
        <h1 className="display-5 fw-bold mt-3">
          Plan better.
          <br />
          Manage smarter.
        </h1>
        <p className="text-white-50 mt-3">
          A clear view of tasks, feedback and customer reviews — all in one
          place.
        </p>
      </div>
      <small className="text-white-50">© 2026 Task Manager</small>
    </section>
    <section className="col-lg-6 p-4 p-md-5 bg-white">
      <div className="d-lg-none brand mb-4">
        <span className="brand-mark">
          <i className="bi bi-check2-square" />
        </span>{" "}
        Task Manager
      </div>
      <div className="mb-4">
        <span className="lime-label">WELCOME BACK</span>
        <h2 className="fw-bold mt-3 mb-2">Admin Login</h2>
        <p className="text-secondary">
          Sign in to access your admin dashboard.
        </p>
      </div>
      <form id="loginForm">
        <div className="mb-3">
          <label className="form-label fw-semibold" htmlFor="email">
            Email address
          </label>
          <input
            className="form-control form-control-lg"
            id="email"
            type="email"
            defaultValue="admin@taskmanager.com"
            required=""
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold" htmlFor="password">
            Password
          </label>
          <div className="input-group input-group-lg">
            <input
              className="form-control"
              id="password"
              type="password"
              defaultValue="Admin@123"
              required=""
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              id="togglePassword"
            >
              <i className="bi bi-eye" />
            </button>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="remember"
              defaultChecked=""
            />
            <label className="form-check-label small" htmlFor="remember">
              Remember me
            </label>
          </div>
          <a href="#" className="small text-decoration-none">
            Forgot password?
          </a>
        </div>
        <button className="btn btn-primary btn-lg w-100" type="submit">
          Sign In <i className="bi bi-arrow-right ms-2" />
        </button>
        <div id="loginError" className="alert alert-danger mt-3 d-none mb-0">
          Invalid login details.
        </div>
      </form>
      <div className="demo-hint mt-4">
        <strong>Demo credentials</strong>
        <br />
        <span>admin@taskmanager.com</span>
        <br />
        <span>Admin@123</span>
      </div>
    </section>
  </div>
</main>

  )
}
