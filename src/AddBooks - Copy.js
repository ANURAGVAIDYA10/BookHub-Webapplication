import axios from 'axios';
import"./Addbook.css";
import {useForm} from 'react-hook-form';
import AdminNavbar from './AdminNavbar';

function AddBooks() {
   
    let {register,handleSubmit}=useForm();
    function addbook(data){
        axios.post("http://localhost:8080/addbook",data).then((res)=>{
            console.log(res);
            alert("Book Added")
        }).catch((error)=>{
            alert("Book didnt Added")
        })
    }
  return (
    <>
    <AdminNavbar />

    <div className='form'>
        <form onSubmit={handleSubmit(addbook)}>
            <div className='in1'>
                <label for='bookname'><b>Book Title</b></label>
                <input type='text' {...register("title")} placeholder='Enter Book title '></input>
                </div>
                <br></br>
                <div className='in2'>
                <label for='bookauther'><b>Book Author </b></label>
                <input type='text'{...register("deccription")} placeholder='Enter Book description'></input>
                </div>
                <br></br>
                <div className='in3'>
                <label for='booktype'><b>Book Type </b></label>
                <input type='text' {...register("Price")} placeholder='Enter Book Price'></input>
                </div><br></br>
                <button type='submit' id='btn'>Add BOOk</button>
                <div className='note'>
                <p><b>NOTE:- Add Detials of book You want we will get back to you as soon as possible</b></p>
                <p><b>Thank You !! </b></p>
                </div>
        </form> 
    </div>
    </>
  )
}

export default AddBooks
