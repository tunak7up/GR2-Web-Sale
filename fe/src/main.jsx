import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './context/CartContext'; // <-- Import này
import './index.css'; 
import './assets/css/styles.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider> {/* <-- Bọc App lại */}
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);