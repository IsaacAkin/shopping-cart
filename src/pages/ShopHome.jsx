import '../styles/styles.css';
import MainContent from "../components/MainContent";
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";

export default function ShopHome() {
  const [allProducts, setAllProducts] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useOutletContext();

  function handleCart(id, title, price, category, image, itemCount) {
    const existingProduct = cart.find(product => product.id === id);

    // sets the total price to match the cost of the item count for both new and existing items
    if(existingProduct) {
      setCart(previous => (previous.map(product => product.id === id ? { ...product, itemCount: product.itemCount + itemCount, price: product.price + (price * itemCount) } : product)));
    } else {
      setCart(previous => ([ ...previous, { id, title, price: (price * itemCount), category, image, itemCount }]));
    }
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
      async function fetchProducts() {
          try {
              const response = await fetch('https://fakestoreapi.com/products');
              
              if (!response.ok) {
                  throw new Error(`Error: ${response.status}`);
              }

              const data = await response.json();
              
              setAllProducts(data);
          } catch (err) {
              setError(err)
          } finally {
              setLoading(false);
          }
      }

      fetchProducts();
  }, []);

  // creates a cache of all products in local storage for easy information retrieval
  useEffect(() => {
    const cache = localStorage.getItem('cache');
    const database = cache ? JSON.parse(cache) : null;

    if (database != null) {
      return;
    } else {
      localStorage.setItem('cache', JSON.stringify(allProducts));
    }

  }, [allProducts]);

  return (
    <div className='grid-container'>
      {loading && <p>Loading...</p>}
      {error && <p>Error loading content</p>}
      {
        allProducts && (
          <MainContent products={allProducts} onClick={handleCart} />
        )
      }
    </div>
  )
}
