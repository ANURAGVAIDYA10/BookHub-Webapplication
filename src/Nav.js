import React from 'react';
import './Nav.css'; 
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
// import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  return (
    <header className="navbar" id='nav'>
      <div className="logo">
        <img className='bwi' src='https://static.vecteezy.com/system/resources/previews/024/281/519/non_2x/school-illustration-blue-book-icon-free-png.png'></img>
        <span className='bw'>BookWorld</span>
      </div>

      <nav>
        <ul className="nav-links">
          <li><a href="#">  Home</a></li>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Best Sellers</a></li>
          <li><a href="#">Offers</a></li>
          <li className="dropdown-content ">
            {/* <select className='type'  onChange={()=>{change()}}>
              <option value={Funny} >Funny</option>
              <option value={Action}>Action</option>
              <option value={Mystery}>Mystery</option>
              <option value={Adventure}>Adventure</option>
            </select> */}
            
          </li>
        </ul>
      </nav>

      <div className="search-container">
        <input type="text" placeholder="Search books..." id="searchBar" />
        <button className="search-btn"><img src='https://cdn-icons-png.flaticon.com/512/10542/10542575.png' alt="Search" /></button>
      </div>

      <div className="user-info">
      {/* <FaCartShopping /> */}
        <a href="#">Cart</a>
      </div>
    </header>

  );
};

export default Navbar;
