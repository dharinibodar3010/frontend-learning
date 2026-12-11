import React, {useState,useEffect} from 'react'
import axios from 'axios';

export default function AdminCountData() {
   const[data,setData]=useState([]);
   useEffect(()=>{
    // fetch data via axios 
    axios.get(`http://localhost:8000/tasks`).then((resposnse)=>{
      setData(resposnse.data);
    })

  },[data]); //one times render and update on run times data in components 
  return (
    <div>
      {data.length}
    </div>
  )
}
