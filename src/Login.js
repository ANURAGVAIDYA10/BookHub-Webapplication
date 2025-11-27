import React, { useState } from "react";
import './Login.css'; 
import RegistrationForm from "./Registrationform";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  let nav=useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
  
    axios.post(`http://localhost:8080/user/${email}/${password}`).then((res)=>{
  console.log(res);
  
      if(res.data==="User exists"){
     nav('/home')

      }
      else{
        alert("Invalid Credentials")
      }
    }).catch((error)=>{
console.log(error);

    })

    setError(""); 
    console.log("Form submitted with email:", email, "password:", password);
  };


  
  return (
    <div  className='container-fluid'>  
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="submit-btn">Login</button>
        </form>
        <p>Don't have account</p><Link to={'/'}> Register</Link><br></br>
        <Link to={'/AdminLogin'}>Admin</Link>
      </div>
    </div>
    </div>
    
  );
};

export default LoginForm;

