import React,{useState,useEffect} from 'react'

export default function ApiCall() {
    const [data,setData] = useState([])

    useEffect(()=>{
        // fetch('https://jsonplaceholder.typicode.com/users')
        fetch('https://jsonplaceholder.typicode.com/photos')
        .then((response)=>response.json())
        .then((data)=>setData(data))        
    },[])
  return (
    <div>
        <h1>API Call</h1>
        <ul>
            {data.map((items)=>(
                <>
                <img src={items.thumbnailUrl} alt={items.title} />
                <li key={items.id}>{items.title}</li>
              
                <hr />
                </>
            ))}
        </ul>
    </div>
  )
}
