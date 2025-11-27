import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter} from 'react-router-dom'
import RegistrationForm from './Registrationform';
import { CartContextProvider } from './CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <CartContextProvider>
  <BrowserRouter>
 
 <App/>
 

 </BrowserRouter>
  </CartContextProvider>

   
  
);


reportWebVitals();
