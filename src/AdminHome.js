import React from 'react';
import AdminNavbar from './AdminNavbar'; // Import the AdminNavbar component
import { Link } from 'react-router-dom';
import AddBooks from './AddBooks';

const AdminHome = () => {
  return (
    <>
    <AdminNavbar />
    <div>
      <div className="admin-home-content">
        <h1>Welcome to Admin Dashboard</h1>
        <p>Manage books  orders and more!</p>
      </div>
    </div>
    </>
  );
};

export default AdminHome;
