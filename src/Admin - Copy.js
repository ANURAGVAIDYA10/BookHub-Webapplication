import React, { useState } from 'react';
import './Admin.css';
import { Link, useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  
  const ADMIN_EMAIL = 'anuragvaidya723@gmail.com';
  const ADMIN_PASSWORD = 'Anurag@123098';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Both fields are required.');
      return;
    }

   
    if (username === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setError('');
     
      console.log('Logging in with:', { username, password });
      navigate('/admin-home'); 
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-form">
        <h2>Admin Login</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Email</label>
            <input
              type="email"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="submit-button">Login</button><br /><br />
          <p></p><Link to={'/'}> Register</Link>
          <p></p><Link to={'/LoginForm'}>Login</Link><br />
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
