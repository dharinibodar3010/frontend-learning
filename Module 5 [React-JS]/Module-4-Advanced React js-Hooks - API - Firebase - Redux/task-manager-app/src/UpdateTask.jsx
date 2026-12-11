import React from 'react'
import HeaderApp from './HeaderApp'
import FooterApp from './FooterApp'

export default function UpdateTask() {
  return (
   <> 
   <HeaderApp />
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
  <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
    <div className="d-flex align-items-center mb-4">
      <span
        className="badge text-dark fw-semibold px-3 py-2 me-2 shadow-sm"
        style={{ backgroundColor: "#eeff41" }}
      >
        <i className="bi bi-plus-circle-fill me-1"></i> New Task
      </span>
      <h2 className="h4 fw-bold text-dark mb-0">Edit  Task</h2>
    </div>

    <form>
      {/* Task Title */}
      <div className="mb-3">
        <label htmlFor="taskTitle" className="form-label fw-semibold text-dark">
          Task Title <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className="form-control form-control-lg"
          id="taskTitle"
          placeholder="e.g., Complete project wireframes"
          required
        />
      </div>

      {/* Category & Priority Row */}
      <div className="row g-3 mb-3">
        <div className="col-sm-6">
          <label htmlFor="taskCategory" className="form-label fw-semibold text-dark">
            Category
          </label>
          <select className="form-select" id="taskCategory" defaultValue="Work">
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Urgent">Urgent</option>
            <option value="Meeting">Meeting</option>
          </select>
        </div>

        <div className="col-sm-6">
          <label htmlFor="taskPriority" className="form-label fw-semibold text-dark">
            Priority
          </label>
          <select className="form-select" id="taskPriority" defaultValue="Medium">
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Due Date & Status Row */}
      <div className="row g-3 mb-3">
        <div className="col-sm-6">
          <label htmlFor="taskDueDate" className="form-label fw-semibold text-dark">
            Due Date <span className="text-danger">*</span>
          </label>
          <input
            type="date"
            className="form-control"
            id="taskDueDate"
            required
          />
        </div>

        <div className="col-sm-6">
          <label htmlFor="taskStatus" className="form-label fw-semibold text-dark">
            Status
          </label>
          <select className="form-select" id="taskStatus" defaultValue="Pending">
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Task Description */}
      <div className="mb-4">
        <label htmlFor="taskDescription" className="form-label fw-semibold text-dark">
          Description
        </label>
        <textarea
          className="form-control"
          id="taskDescription"
          rows="3"
          placeholder="Add notes, links, or subtasks..."
        ></textarea>
      </div>

      {/* Submit & Reset Buttons */}
      <div className="d-flex flex-wrap gap-2">
        <button
          type="submit"
          className="btn btn-lg text-white px-4 shadow-sm flex-grow-1"
          style={{ backgroundColor: "#546e7a" }}
        >
          <i className="bi bi-check2-circle me-1"></i> Update Task
        </button>
        <button
          type="reset"
          className="btn btn-lg text-dark fw-semibold px-4 shadow-sm"
          style={{ backgroundColor: "#eeff41" }}
        >
          Clear
        </button>
      </div>
    </form>
  </div>
</div>
  </div>
</section>
<FooterApp />
</>
  )
}
