import React,{useState,useEffect} from 'react'
import HeaderApp from './HeaderApp'
import FooterApp from './FooterApp'
import axios from 'axios';
import CountData from './CountData';

export default function ManageTask() {
  const[data,setData]=useState("");
  // manage task 
  useEffect(()=>{
    // fetch data via axios 
    axios.get(`http://localhost:8000/tasks`).then((resposnse)=>{
      setData(resposnse.data);
    })

  },[]);

return (
<> 
<HeaderApp />
<section className="container py-5 shadow mt-5">
<div className="row align-items-center g-5 py-lg-4 p-5">
{/* FIRST GRID: Animated GIF Display */}
<div className="col-12 col-lg-4 text-center animate__animated animate__fadeInLeft">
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
<div className="col-12 col-lg-8 animate__animated animate__fadeInRight vh-100 overflow-auto">
  <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
    {/* Card Header & Task Counter */}
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div className="d-flex align-items-center">
        <span
          className="badge text-dark fw-semibold px-3 py-2 me-2 shadow-sm"
          style={{ backgroundColor: "#eeff41" }}
        >
          <i className="bi bi-kanban-fill me-1"></i> Overview
        </span>
        <h2 className="h4 fw-bold text-dark mb-0">Manage Tasks</h2>
      </div>
      <span className="badge rounded-pill text-white px-3 py-2" style={{ backgroundColor: "#546e7a" }}>
        <span className='badge badge-danger bg-danger text-white rounded-circle p-1 fs-5'>{data.length}</span> Tasks
      </span>
    </div>

    {/* Search & Status Filter Bar */}
    <div className="row g-2 mb-4">
      <div className="col-sm-7">
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0"
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />
        </div>
      </div>

      <div className="col-sm-5">
        <select className="form-select bg-light" defaultValue="All" aria-label="Filter by status">
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>

    {/* Responsive Task List */}

  {data && data.map((item)=>{
    return (
      <>
     
       <div className="d-flex flex-column gap-3 m-2">
      {/* Task Item 1 */}
      <div className="p-3 rounded-3 border bg-light-subtle d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="badge bg-danger-subtle text-danger border border-danger-subtle">High</span>
            <span className="badge bg-warning-subtle text-dark border border-warning-subtle">Pending</span>
            <small className="text-muted">
              <i className="bi bi-calendar-event me-1"></i>{item.dueDate}
            </small>
          </div>
          <h6 className="fw-bold text-dark mb-1">{item.title}</h6>
          <small className="text-secondary">Category: {item.taskCategory}</small>
        </div>

        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-sm text-white"
            style={{ backgroundColor: "#546e7a" }}
            title="Edit Task"
          >
            <i className="bi bi-pencil-square"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-success"
            title="Mark Completed"
          >
            <i className="bi bi-check-lg"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            title="Delete Task"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>

    

    </div>

    
      </>
    )
  })}


  
    {/* Bottom Quick Action */}
    <div className="mt-4 pt-2 border-top d-flex justify-content-between align-items-center">
      <small className="text-muted">Showing 3 of 3 tasks</small>
      <a
        href="#add-task"
        className="btn btn-sm text-dark fw-semibold px-3 shadow-sm"
        style={{ backgroundColor: "#eeff41" }}
      >
        <i className="bi bi-plus-lg me-1"></i> Add New Task
      </a>
    </div>
  </div>
</div>
</div>
</section>
<FooterApp />
</>
)
}
