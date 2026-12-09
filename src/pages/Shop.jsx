import { useState } from 'react';
import { Outlet } from 'react-router';
import Navbar from "../components/Navbar";
import ShopNavbar from "../components/ShopNavbar";
import '../styles/styles.css';

export default function Shop() {
  const [cart, setCart] = useState(() => {
    const selectedItems = localStorage.getItem('cart');
    return selectedItems ? JSON.parse(selectedItems) : [];
  });

  const quantity = cart.reduce((sum, items) => sum + items.itemCount, 0);

  return (
    <div className="app">
      <Navbar cartItems={quantity}/>
      <div className="shop">
        <ShopNavbar />
        <div className="main-contents" style={{ border: '1px solid red'}}>
          <Outlet context={[cart, setCart]} />
        </div>
      </div>
    </div>
  )
}
