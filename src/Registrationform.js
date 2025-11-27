import React, { useState } from "react";
import './RegistrationForm.css'; 
import { Link, Router, Routes, useNavigate } from "react-router-dom";
import LoginForm from "./Login";
import { Route } from "react-router-dom";
import axios from "axios";

const RegistrationForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  
  const existingEmails = ["test@example.com", "user@example.com"]; 

  let nav=useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (!username || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

   let u={
    username:username,
    email:email,
    password:password

   }

   axios.post("http://localhost:8080/adduser", u).then((res)=>{

    if(res.data=="User Added"){
   
      nav('/LoginForm');  


    }
    else{
      alert("Email Already Exists!!!")
    }

   })
    setError(""); 
    setSuccess(true);
    console.log("Form submitted:", { username, email, password });
  };



  return (
    <div className="maindivR">
    
    <div  className="registration-container">
      <div className="registration-box">
        <h2>Register</h2>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message"></div>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
            />
          </div>
          <div className="input-container">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="input-container">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Choose a password"
            />
          </div>
          <button  type="submit" className="submit-btn">Register</button>
        </form> 
        <p>Already Registered </p><Link to={'/LoginForm'}>Login</Link><br></br>
        <Link to={'/AdminLogin'}>Admin</Link>
      
      </div>
    </div>
    </div>

    
  );
};

export default RegistrationForm;
