import '../styles/styles.css';
import Basket from "../components/Basket";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState(() => {
    const selectedItems = localStorage.getItem('cart');
    return selectedItems ? JSON.parse(selectedItems) : [];
  });

  const quantity = cart.reduce((accumulator, item) => accumulator + item.itemCount, 0);
  const totalCost = cart.reduce((accumulator, item) => accumulator + item.price, 0);

  // Total item count is recalculated upon increasing and decreasing the quantity
  function increaseItemCount(id) {
    setCart(previous => (previous.map(product => product.id === id ? { ...product, itemCount: product.itemCount + 1, price: product.price + (product.price / product.itemCount) } : product)));
  }
  
  function decreaseItemCount(id) {
    setCart(previous => (previous.map(product => product.id === id ? { ...product, itemCount: product.itemCount - 1, price: product.price - (product.price / product.itemCount) } : product)));
  }

  function removeItem(id) {
    setCart(previous => previous.filter(products => products.id !== id));
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <div className='app'>
      <Navbar cartItems={quantity} />
      <div className="cart" style={{display: 'flex'}}>
      <div className="cart-items">
        { cart &&
          <Basket 
            products={cart}
            increase={increaseItemCount}
            decrease={decreaseItemCount}
            onClick={removeItem}
          />
        }
      </div>
      <div className="cart-items-total" style={{ width: 'auto' }}>
        <p>Total: £{Math.round((totalCost + Number.EPSILON) * 100) / 100}</p>
      </div>
      </div>
    </div>
  )
}
