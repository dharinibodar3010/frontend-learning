import React,{useState,useEffect} from 'react'
import SidebarApp from './SidebarApp'
import HeaderApp from './HeaderApp'
import AdminCountData from './AdminCountData'
import axios from 'axios'

export default function AdminManageTask() {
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
<div className="admin-layout">
{/* sidebar here */}
<SidebarApp />
<div className="main-area">
{/* header here */}
<HeaderApp />

<main className="content-area">
<div className="page-heading d-flex flex-wrap justify-content-between align-items-center gap-3">
<div>
<span className="eyebrow">WORKSPACE</span>
<h1>Manage Tasks</h1>
<p>Create, assign and track all your team's tasks.</p>
</div>
<button
className="btn btn-primary"
data-bs-toggle="modal"
data-bs-target="#taskModal"
>
<i className="bi bi-plus-lg me-2" />
Add Task
</button>
</div>
<div className="panel-card mb-4">
<div className="row g-3 align-items-center">
<div className="col-md-5">
<div className="search-box">
<i className="bi bi-search" />
<input
id="taskSearch"
className="form-control"
placeholder="Search tasks..."
/>
</div>
</div>
<div className="col-md-3">
<select id="statusFilter" className="form-select">
<option value="">All statuses</option>
<option>Pending</option>
<option>In Progress</option>
<option>Completed</option>
</select>
</div>

<div className="col-md-4 text-md-end">
<span className="text-secondary small" id="taskResultCount">
Showing tasks
</span>
</div>
</div>
</div>
<div className="panel-card">
<div className="panel-heading">
<div>
<h5>All Tasks</h5>
<p>Manage task details and progress</p>
</div>
<span className="soft-badge bg-danger fs-6 text-white" id="taskCountBadge">
<AdminCountData />
</span>
</div>
<div className="table-responsive">
<table className="table align-middle admin-table">
<thead>
<tr>
<th>Task Title</th>
<th>Priority</th>
<th>Task Status</th>
<th>Due Date</th>
<th className="text-end">Actions</th>
</tr>
</thead>

<tbody>
{data && data.map((items)=>{
return(
<>
<tr>
<td>{items.title}</td> 
<td>{items.taskPriority}</td>
<td>{items.taskStatus}</td>
<td>{items.dueDate}</td>
<td><button type='button' className='bg-danger text-white btn btn-sm'><span className='bi bi-trash'></span></button></td>     
</tr>
</>
)
})}

</tbody>
<tbody />
</table>
</div>
</div>

</main>
</div>
</div>
<div className="sidebar-backdrop" id="sidebarBackdrop" />
</>
)
}
