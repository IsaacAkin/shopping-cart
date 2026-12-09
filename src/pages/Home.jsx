import '../styles/styles.css';
import { Navbar } from '../components/utils.jsx';

export default function Home() {
  const selectedItems = localStorage.getItem('cart');
  const cart = selectedItems ? JSON.parse(selectedItems) : [];
  const quantity = cart.reduce((sum, items) => sum + items.itemCount, 0);

  return (
    <>
      <Navbar cartItems={quantity} />
      <h1>Shopping Cart</h1>
    </>
  )
}
