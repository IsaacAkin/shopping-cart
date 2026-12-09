import { useState } from "react";

function ItemCard({ id, title, price, category, imageSrc, onClick }) {
    const [itemCount, setItemCount] = useState(1);

    function increaseItemCount() {
        setItemCount(itemCount + 1);
    }
    
    function decreaseItemCount() {
        itemCount > 1 && setItemCount(itemCount - 1);
    }
    
    function handleItemCount(e) {
        if (isNaN(e.target.value)) return; // doesn't allow strings or symbols to be entered
        
        if (e.target.value <= 0) {
            setItemCount(0);
        } else {
            setItemCount(Number(e.target.value));
        }
    }
    
    function resetItemCount() {
        // doesn't allow an item to be added to the cart with an itemCount of 0
        if (itemCount === 0) {
            setItemCount(1);
        }
    }

    return (
        <div className="item-card" style={{ border: '1px solid black ', padding: '10px' }}>
            <div>
                <img src={imageSrc} alt={title} />
            </div>
            <div>
                <p>{title}</p>
                <p>£{price}</p>
                <span className="toggleQuantity" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid black' , margin: '0', padding: '0' }}>
                    <button onClick={decreaseItemCount}>-</button>
                    <input type="text" value={itemCount}
                    onChange={handleItemCount}
                    onBlur={resetItemCount}
                    style={{ textAlign: 'center', margin: 0, padding: 0, width: '2rem'}}
                    />
                    <button onClick={increaseItemCount}>+</button>
                </span>
                <button onClick={() => onClick(id, title, price, category, imageSrc, itemCount)} style={{ justifySelf: 'center'}}>Add to cart</button>
            </div>
        </div>
    )
}

export default function MainContent({ products, onClick }) {
    return (
        <div className="main-content">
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