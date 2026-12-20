import { useState } from 'react';
import { Outlet } from 'react-router';
import Navbar from "../../components/Navbar/Navbar";
import ShopNavbar from "../../components/ShopNavbar/ShopNavbar";
import styles from './Shop.module.css';

export default function Shop() {
  const [cart, setCart] = useState(() => {
    const selectedItems = localStorage.getItem('cart');
    return selectedItems ? JSON.parse(selectedItems) : [];
  });

  const quantity = cart.reduce((sum, items) => sum + items.itemCount, 0);

  return (
    <div className="app">
      <Navbar cartItems={quantity}/>
      <div className={styles.shop}>
        <ShopNavbar />
        <div className={styles.mainContent}>
          <Outlet context={[cart, setCart]} />
        </div>
      </div>
    </div>
  )
}
