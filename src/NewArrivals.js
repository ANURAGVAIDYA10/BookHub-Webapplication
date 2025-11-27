import React, { useState, useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const NewArrivalsPage = () => {
  const AllBooks = [
    {
      title: "The Lord Of The Rings",
      description: "A high-fantasy epic novel by J.R.R. Tolkien.",
      price: "$120",
      category: "Funny",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8XWHUf60kJQViqsPAUltoWZc92r_fmzPh1w&s",
      isNewArrival: true
      
    },
    {
      title: "The Girl with the Dragon Tattoo",
      description: "A mystery crime thriller novel by Stieg Larsson.",
      price: "$18",
      category: "Mystery",
      imageUrl: "https://m.media-amazon.com/images/M/MV5BMTczNDk4NTQ0OV5BMl5BanBnXkFtZTcwNDAxMDgxNw@@._V1_FMjpg_UX1000_.jpg",
      isNewArrival: true
      
    },
    {
        title: "The Matrix: Philosophy You Need To Know The Matrix ",
        description: "An exploration of philosophical themes in the sci-fi movie 'The Matrix'.",
        price: "$40",
        category: "Action",
        imageUrl: "https://m.media-amazon.com/images/I/61ZIHdUtFqL._AC_UF1000,1000_QL80_.jpg",
        isNewArrival: true
    },
    {
      title: "The Lion, the Witch and the Wardrobe",
      description: "A fantasy novel by C.S. Lewis, part of 'The Chronicles of Narnia'.",
      price: "$160",
      category: "Mystery",
      imageUrl: "https://res.cloudinary.com/bookbub/image/upload/t_ci_ar_6:9_padded,f_auto,q_auto,dpr_1/v1708099268/pro_pbid_10759.jpg",
      isNewArrival: true
    }];
  const newArrivals = AllBooks.filter(book => book.isNewArrival);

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
      
      {newArrivals.map((book) => (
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




export default NewArrivalsPage
