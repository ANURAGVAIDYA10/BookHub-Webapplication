import logo from './logo.svg';
import './App.css';
import Display from './Display';
import AddBooks from './AddBooks';
import { Route, Routes } from 'react-router-dom';
import BookDetails from './BookDetails';
import Login from './Login';
import RegistrationForm from './Registrationform';
import LoginForm from './Login';
import Home from './Home';
import Nav from './Nav';
import Cart from './Cart';
import 'bootstrap/dist/css/bootstrap.min.css';
import NewArrivalsPage from './NewArrivals';
import BestSellersPage from './BestSellers';
import OffersPage from './OfferPage';
import AdminLogin from './Admin';
import AdminNavbar from './AdminNavbar';
import AdminHome from './AdminHome';
import DeleteBookForm from './DeleteBook';
import AdminViewOrders from './AdminViewOrders';
import AdminBestSeller from './AdminBestSeller';


function App() {
  return (
    <div className="App">
    
    <Routes>  
     <Route path='/cart' element={<Cart/>}></Route>
      {/* <Route path='/' element={<Home/>}></Route> */}
      <Route path='/Home' element={<Home/>}></Route>
       <Route path='/' element={<RegistrationForm/>}></Route>  
        <Route path='/LoginForm' element={<LoginForm/>}></Route> 
      <Route path="/new-arrivals" element={<NewArrivalsPage />} />
        <Route path="/best-sellers" element={<BestSellersPage />} />
        <Route path="/offers" element={<OffersPage />}/>
        <Route path='/AdminLogin' element={<AdminLogin />}/>
        <Route path='/AdminLogin' element={<AdminLogin />} />
        <Route path='/admin-home' element={<AdminHome />} />
         <Route path="/add-book" element={<AddBooks />} />
         <Route path="/delete-book" element={<DeleteBookForm />} />
         <Route path="/view-orders" element={<AdminViewOrders />} />
         <Route path="/best-seller" element={<AdminBestSeller />}/>

        </Routes>

    

    </div>
  );
}

export default App;
