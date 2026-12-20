import { NavLink } from 'react-router';
import styles from './Navbar.module.css';

export default function Navbar({ cartItems }) {
    return (
        <header>
            <span>
                <h1>Shopping Cart</h1>
            </span>
            <nav className={styles.navbar}>
                <NavLink to={'/'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Home</NavLink>
                <NavLink to={'/shop'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Shop</NavLink>
            </nav>
            <div className={styles.cartContainer}>
                <NavLink to={'/cart'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Cart {cartItems && cartItems}</NavLink>
            </div>
        </header>
    )
}