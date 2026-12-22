import { useState } from "react";
import styles from './MainContent.module.css';
import Button from '../Button/Button';

function ItemCard({ id, title, price, category, imageSrc, onClick }) {
    const [quantity, setQuantity] = useState(1);

    function increaseQuantity() {
        setQuantity(quantity + 1);
    }
    
    function decreaseQuantity() {
        quantity > 1 && setQuantity(quantity - 1);
    }
    
    function handleQuantity(e) {
        if (isNaN(e.target.value)) return; // doesn't allow strings or symbols to be entered
        
        if (e.target.value <= 0) {
            setQuantity(0);
        } else {
            setQuantity(Number(e.target.value));
        }
    }
    
    function resetQuantity() {
        // doesn't allow an item to be added to the cart with an itemCount of 0
        if (quantity === 0) {
            setQuantity(1);
        }
    }

    return (
        <div className={styles.itemCard}>
            <img src={imageSrc} alt={title} className={styles.shopImage} />
            <p>{title}</p>
            <p>£{price}</p>
            <div>
                <Button label="-" style="alterQuantity" onClick={decreaseQuantity} />
                <input type="text" value={quantity}
                onChange={handleQuantity}
                onBlur={resetQuantity}
                className={styles.input}
                />
                <Button label="+" style="alterQuantity" onClick={increaseQuantity} />
            </div>
            <Button 
            style='addToCart'
            onClick={() => onClick(id, title, price, category, imageSrc, quantity)}
            />
        </div>
    )
}

export default function MainContent({ products, onClick }) {
    return (
        <div className={styles.shopContent}>
            {
                products.map(product => (
                    <ItemCard
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        category={product.category}
                        imageSrc={product.image}
                        onClick={onClick}
                    />
                ))
            }
        </div>
    )
}