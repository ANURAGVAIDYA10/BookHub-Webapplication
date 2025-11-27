import React, { useContext, useState } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';
import "./Cart.css";
import { Placeholder } from 'react-bootstrap';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function Cart() {
  const { cart, setCart } = useContext(CartContext);  // Access cart and setCart from context
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Function to calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, book) => {
      const quantity = book.quantity || 1; // Default to 1 if quantity is not provided
      const price = parseFloat(book.price.replace('$', ''));
      return total + (price * quantity);
    }, 0);
  };

  // Function to remove an item from the cart
  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, idx) => idx !== index); // Remove the item by index
    setCart(updatedCart);  // Update the cart state
  };

  const placeorder = async () => {
    const totalAmount = parseFloat(calculateTotal()) * 100; // Convert to paise
  
    // Ensure Razorpay script is loaded
    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded. Please check your internet connection.");
      return;
    }
  
    const options = {
      key: "rzp_test_WATKi71JrO3ys8", // Replace with your Razorpay Key ID
      amount: totalAmount,
      currency: "INR",
      name: "Bookhub ",
      description: "Purchase Order",
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
        setCart([]);
       
      },
      prefill: {
        name: "",
        email: "",
        contact: "9999999999",
      },
      theme: {
        color: "#3399cc",
      }
    };
  
    const razorpayInstance = new window.Razorpay(options);
    razorpayInstance.open();
  };

  if (cart === null || cart.length === 0) {
    return (
      <div>
        <header className="navbar" id="nav">
          <div className="logo">
            <img className="bwi" src="https://static.vecteezy.com/system/resources/previews/024/281/519/non_2x/school-illustration-blue-book-icon-free-png.png" alt="BookWorld Logo" />
            <span className="bw">BookWorld</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li><Link to={'/home'}>Home</Link></li>
               <li><Link to="/offers">Offers</Link></li> 
            </ul>
          </nav>
          <div className="search-container">
            <input type="text" placeholder="Search books..." id="searchBar" />
            <button className="search-btn"><SearchIcon/></button>
          </div>
          <div className="user-info">
          <Link to={'/cart'}><ShoppingCartIcon/>Cart</Link>
          </div>
        </header>
        <h1>Your Cart Is Empty!!!</h1>
      </div>
    );
  }

  return (
    <div>
      <header className="navbar" id="nav">
        <div className="logo">
          <img className="bwi" src="https://static.vecteezy.com/system/resources/previews/024/281/519/non_2x/school-illustration-blue-book-icon-free-png.png" alt="BookWorld Logo" />
          <span className="bw">BookWorld</span>
        </div>
        <nav>
          <ul className="nav-links">
            <li><Link to={'/home'}>Home</Link></li>
           <li><Link to="/offers">Offers</Link></li> 
          </ul>
        </nav>
        <div className="search-container">
          <input type="text" placeholder="Search books..." id="searchBar" />
          <button className="search-btn"><img src="https://cdn-icons-png.flaticon.com/512/10542/10542575.png" alt="Search" /></button>
        </div>
        <div className="user-info">
          <Link to={'/cart'}><ShoppingCartIcon />Cart</Link>
        </div>
      </header>

      <section className="featured-books">
        <h3>Your Cart</h3>
        <div className="book-list">
          {cart.map((book, index) => (
            <div className="book-item" key={index}>
              <img src={book.imageUrl} alt={book.title} />
              <p>{book.title}</p>
              <p id="bookprice">${book.price}</p>
              
              {/* Updated Quantity Section */}
              <div className="quantity-container">
                <label>Quantity:</label>
                <input
                  type="number"
                  value={book.quantity || 1}
                  onChange={(e) => {
                    const updatedCart = [...cart];
                    updatedCart[index].quantity = e.target.value;
                    setCart(updatedCart);
                  }}
                  min="1"
                  className="quantity-input"
                />
              </div>

              <button
                className="btn"
                onClick={() => removeFromCart(index)} // Handle item removal
              >
                Remove From Cart
              </button>
            </div>
          ))}
        </div>

        {/* Total Price Section */}
        <div className="total-price">
          <h4>Total: ${calculateTotal()}</h4>
        </div>

        {/* Place Order Button */}
        <button className="place-order-btn" onClick={placeorder}>Place Order</button>

        
        {orderPlaced && (
          <div className="order-message">
            <p>Order Placed Successfully! Thank you for shopping with us.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;
