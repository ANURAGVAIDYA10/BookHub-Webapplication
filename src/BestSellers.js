import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';


const BestSellersPage = () => {
  const AllBooks = [ {
    title: "The Origin Of Species",
    description: "A scientific work by Charles Darwin, foundational to evolutionary biology.",
    price: "$220",
    category: "Adventure",
    imageUrl: "https://cdn.kobo.com/book-images/7f7cb400-e00d-4608-9fd8-e8c672820781/1200/1200/False/the-origin-of-species-44.jpg",
    isBestSeller: true 
    
  },
  {
    title: "Black Beauty",
    description: "A novel by Anna Sewell, narrated by a horse named Black Beauty.",
    price: "$90",
    category: "Action",
    imageUrl: "https://imgix.bustle.com/mic/8bbbdda514033ecb49e99d5c69669366b65c1f981cd8719449cd49f4e1a860ab.jpg?w=273&h=435&fit=crop&crop=faces&dpr=2",
    isBestSeller: true 
  },{
    title: "Percy Jackson & the Olympians",
    description: "An adventure novel by Rick Riordan about a boy who discovers he's the son of Poseidon.",
    price: "$12",
    category: "Adventure",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb0KNejMra1DiJqUhfLOTJVnxdP60XZJAOhQ&s",
    isBestSeller: true 
  },
  {
    title: "Sherlock Holmes: The Complete Collection",
    description: "A collection of Arthur Conan Doyle's famous detective stories featuring Sherlock Holmes.",
    price: "$35",
    category: "Mystery",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXbdAkKYfF0DP6lBxJ4LD8hJfVwdZFB0W42g&s",
    isBestSeller: true 
  }];
  const bestSellers = AllBooks.filter(book => book.isBestSeller);

  const { cart, setCart } = useContext(CartContext);

  const addToCart = (book) => {
    setCart((prevCart) => [...prevCart, book]);
  };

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
              <li><Link to="/offers">Offers</Link></li> 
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
    <div className="book-list">
      {bestSellers.map((book) => (
        <div className="book-item" key={book.title}>
          <img src={book.imageUrl} alt={book.title} />
          <p>{book.title}</p>
          <p>{book.price}</p>
          <button className="btn" onClick={() => addToCart(book)}>Add To Cart</button>
        </div>
      ))}
    </div>
    </>
  );
};



    
    export default BestSellersPage
    