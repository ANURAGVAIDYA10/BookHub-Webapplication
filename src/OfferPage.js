// OffersPage.js

import React from "react";
import { Link } from "react-router-dom";
import "./OfferPage.css";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';


const OffersPage = () => {
  return (

    <>
    
         <header className="navbar" id='nav'>
              <div className="logo">
                <img className='bwi' src='https://static.vecteezy.com/system/resources/previews/024/281/519/non_2x/school-illustration-blue-book-icon-free-png.png'></img>
                <span className='bw'>BookWorld</span>
              </div>
        
              <nav>
                <ul className="nav-links">
                  <li><Link to={'/home'}>Home</Link></li>
                  <li><a href="#">Offers</a></li>
                </ul>
              </nav>
        
              <div className="search-container">
                <input type="text" placeholder="Search books..." id="searchBar" />
                <button className="search-btn"><img src='https://cdn-icons-png.flaticon.com/512/10542/10542575.png' alt="Search" /></button>
              </div>
        
              <div className="user-info">
         <Link to={'/cart'}><ShoppingCartIcon/>Cart</Link>
              </div>
            </header>




    <div className="offers-page">
        <h1>Oops !! No Offers Aveliable Now </h1><br></br>
        <br></br>
        <br></br>
        <h1 className="head1">UpComming Offerss !!!!!!</h1>
        <h2>Diwali !!</h2>
      <h3>Exclusive Offers for You!</h3>
      <p>Check out our special discounts on selected books. Don't miss out!</p>
      <p>Limited time only, grab your favorites now!</p>
      <Link to="/home">Shop Now !!</Link>
    </div>
    </>
  );
};

export default OffersPage;
