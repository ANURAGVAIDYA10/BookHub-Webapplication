import React, { useContext, useEffect, useRef, useState } from "react";
import "./Home.css";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
const HomePage = () => {

  const AllBooks = [
    {
      title: "The Lord Of The Rings",
      description: "A high-fantasy epic novel by J.R.R. Tolkien.",
      price: "$120",
      category: "Funny",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8XWHUf60kJQViqsPAUltoWZc92r_fmzPh1w&s",
      
      
    },  
    {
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
    },
    {
      title: "The Lion, the Witch and the Wardrobe",
      description: "A fantasy novel by C.S. Lewis, part of 'The Chronicles of Narnia'.",
      price: "$160",
      category: "Mystery",
      imageUrl: "https://res.cloudinary.com/bookbub/image/upload/t_ci_ar_6:9_padded,f_auto,q_auto,dpr_1/v1708099268/pro_pbid_10759.jpg"
    },
    {
      title: "The Sun Also Rises",
      description: "A novel by Ernest Hemingway about expatriates in Europe after World War I.",
      price: "$250",
      category: "Funny",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMMqLEK_B17_HsICz9cF830w22fyg5l2GjKw&s"
    },
    {
      title: "The Hitchhiker's Guide to the Galaxy",
      description: "A humorous science fiction series by Douglas Adams.",
      price: "$15",
      category: "Funny",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPacq_0b9rpdHFzFLxg0lk37HnUZGmP6ylZw&s"
    },
    {
      title: "The Adventures of Tom Sawyer The Adventures of Tom",
      description: "A novel by Mark Twain about a young boy's adventures along the Mississippi River.",
      price: "$25",
      category: "Adventure",
      imageUrl: "https://m.media-amazon.com/images/I/A1Wad8LO08L._AC_UF1000,1000_QL80_.jpg"
    },
    {
      title: "The Girl with the Dragon Tattoo",
      description: "A mystery crime thriller novel by Stieg Larsson.",
      price: "$18",
      category: "Mystery",
      imageUrl: "https://m.media-amazon.com/images/M/MV5BMTczNDk4NTQ0OV5BMl5BanBnXkFtZTcwNDAxMDgxNw@@._V1_FMjpg_UX1000_.jpg"
    },
    {
      title: "Die Hard: A Study in Action",
      description: "A breakdown of the classic action film 'Die Hard' and its influence on modern action films.",
      price: "$30",
      category: "Action",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQE_pNM7paSEP69Rd1vQtTcSXeNufip5n2iA&s"
    },
    {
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
    },
    {
      title: "The Matrix: Philosophy You Need To Know The Matrix ",
      description: "An exploration of philosophical themes in the sci-fi movie 'The Matrix'.",
      price: "$40",
      category: "Action",
      imageUrl: "https://m.media-amazon.com/images/I/61ZIHdUtFqL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      title: "Good Omens  The Story Of God And Omens Season 2 ",
      description: "A dark comedy novel by Neil Gaiman and Terry Pratchett about the apocalypse.",
      price: "$20",
      category: "Funny",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNxFWd3BeIxToRuKm1rF_Aey0UbIvGvldc1A&s"
    },
    {
      title: "Into the Wild The Wild World The Wild Story  142  The Wild Story You Should Know ",
      description: "A true adventure story by Jon Krakauer about Christopher McCandless's journey into the Alaskan wilderness.",
      price: "$22",
      category: "Adventure",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR00Dphg___UPFbnx3lOcaa1isfpWvwa9kFg&s",
      isNewArrival: true
      
    },
    {
      title: "The Secret History Secret Of The History ....",
      description: "A dark mystery novel by Donna Tartt about a group of college students who commit murder.",
      price: "$28",
      category: "Mystery",
      imageUrl: "https://m.media-amazon.com/images/I/81YhQfeiynL.jpg",
      isNewArrival: true
    },
    {
      title: "Rick Riordan",
      description: "A detailed analysis of Christopher Nolan's iconic action film 'The Dark Knight'.",
      price: "$45",
      category: "Action",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG90Zj-WQuteo7194Uvdw5ml8oEVdpszoAMQ&s",
      isNewArrival: true
      
    }
  ];
  const [showBooks, setShowBooks] = useState(false);
  
  let [Books, setBooks]=useState(AllBooks)
let title=useRef('')
  

  function search() {
    const query = title.current.value.toLowerCase();
     if(query===''){
      setBooks(AllBooks)
     }
     else{
    const searchbook = AllBooks.filter((book) =>
      book.title.toLowerCase().includes(query) 
    );
    setBooks(searchbook); 
     }
    title.current.value=""
  }



  function change(type) {
    if (type === "All") {
      setBooks(AllBooks);  
    } 
    else {
      const filteredBooks = AllBooks.filter((book) => book.category === type);
      setBooks(filteredBooks);
    }
  }

  let {cart, setCart}=useContext(CartContext)

  function addToCart(book) {
    setCart((prevCart) => [...prevCart, book]); 
  }
  function showAllBooks() {
    setShowBooks(true); 
    setBooks(AllBooks)
  }
 

  if(Books===null){
    return <h1>Loading</h1>
  }
  

  return (

    

    <div className="homepage">

<header className="navbar" id='nav'>
      <div className="logo">
        <img className='bwi' src='https://static.vecteezy.com/system/resources/previews/024/281/519/non_2x/school-illustration-blue-book-icon-free-png.png'></img>
        <span className='bw'>BookWorld</span>
      </div>

      <nav>
        <ul className="nav-links">
          <li><Link to={'/home'}>Home</Link></li>
          <li><Link to="/new-arrivals">New Arrivals</Link></li>
          <li><Link to="/best-sellers">Best Sellers</Link></li>
          <li><Link to="/offers">Offers</Link></li> 
          <li className="dropdown">
          <select className='type' onChange={(e) => change(e.target.value)}>
                <option value="All">All</option> 
                <option value="Funny">Funny</option>
                <option value="Action">Action</option>
                <option value="Mystery">Mystery</option>
                <option value="Adventure">Adventure</option>
              </select>
            
          </li>
        </ul>
      </nav>  

      <div className="search-container">
        <input type="text" placeholder="Search books..." id="searchBar"  ref={title}/>
        { <button className="search-btn" onClick={search}><SearchIcon/></button> }
      </div>
      <div className="user-info">
 <Link to={'/cart'}><ShoppingCartIcon/>Cart</Link>
      </div>
    </header>
      
    
      <header className="header">
        <div className="logo">
          <h1>BookHub</h1>
        </div>
      </header>
      <div className="maindiv">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2>Discover Your Next Great Read</h2>
          <p>Explore thousands of books across different genres and start your journey today!</p>
          <button className="cta-btn" onClick={showAllBooks} >Shop Now</button>
        </div>
      </section>
      {showBooks && (
      <section className="featured-books">
      <h3>Featured Books</h3>
      <div className="book-list">
            {
              Books.map((book)=>{
                return (
                  <div className="book-item">
                  <img src={book.imageUrl} />
                  <p>{book.title}</p>
                  <p id="bookprice">${book.price}</p>
                  <button className="btn" onClick={()=>{addToCart(book)}}>Add To Cart</button>  
      
                </div>
                )
              })
            }

      </div>
      </section>
      )}
      </div>

      
      <footer className="footer">
        <div className="footer1">
        <p>&copy; 2025 BookHub. Anurag Vaidya Project.</p>
        <p>Designed by Anurag</p><br></br>
        <p>Contact us :-anuragvaidya710@gmail.com</p>
        <p>Project Creation at IT Vedant</p>
        <p>Guide And Special Thanks To Sneha maam</p>
        </div>

      </footer>
    </div>
  );
};

export default HomePage;
