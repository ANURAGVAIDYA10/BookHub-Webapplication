import React, { useEffect ,useState} from 'react'
import"./Display.css";
import { Link } from 'react-router-dom';
import axios from 'axios';

function Display() {

  let [books,setbooks]=useState(null)

  useEffect(()=>{
    axios.get("http://localhost:8080/getallbooks").then((res)=>{

      console.log(res.data);
      setbooks(res.data)

    }).catch((error)=>{
      console.log(error);
    })


  },[])
  if(books===null){
    return <h1>Loading</h1>
  }
  if(books.length===0){
    return<h1>No Books Avaliable</h1>
  }
  return (
    <div className='div1' >

       <Link to={'/addbook'}>ADD Book</Link> 
      <Link to={'/'}>View All Book</Link> <br></br>
      <br></br>
      {
        books.map((item)=>{

          //card lena jruri nahi hai kisi bhi tag me le skte hai 
          return(
             <div className='div2'>
                {item.bookname}<br></br>
                {item.booktype}<br></br>
                {item.bookauthor}<br></br>
                <link to='/details'></link>
    
                </div>
            
           

          )
        })
      }
      
    </div>
  )
}

export default Display
