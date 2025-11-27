import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function BookDetails() {
    let [book , setbook]=useState(null)
    let {id}=useParams()
    useEffect(()=>{
        axios.get("http://localhost:8080/").then((res)=>{
    
          console.log(res.data);
          setbook(res.data)
    
        }).catch((error)=>{
          console.log(error);
        })
    
    
      },[])
if(book==null){
    return <h1>Loading</h1>
}
  return (
    <div>

<div className='div1' >
<div className='div2'>
                {book.bookname}<br></br>
                {book.booktype}<br></br>
                {book.bookauthor}<br></br>
                
                </div>  
      
    </div>
    </div>
  )
}

export default BookDetails
