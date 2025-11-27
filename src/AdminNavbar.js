import React from 'react';
import { Link } from 'react-router-dom'; 
import './AdminNavbar.css'; 

const AdminNavbar = () => {
  return (
    <nav className="admin-navbar2">
      <div className="navbar-container2">
        <div className="logo2">
          <h2>BookHub Admin</h2>
        </div>
        <ul className="nav-links2">
          <li></li>
          <li><Link to="/admin-home">Home</Link></li>
            <li><Link to="/add-book">Addbooks</Link></li>
          <li><Link to="/delete-book">Delete Book</Link></li>
          <li><Link to="/view-orders">View Orders</Link></li>
          <li><Link to="/best-seller">Best Seller</Link></li>
          <li><Link to="/offer">Offer</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default AdminNavbar;
