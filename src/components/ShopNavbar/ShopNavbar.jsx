import { NavLink } from 'react-router';
import styles from './ShopNavbar.module.css';

export default function ShopNavbar() {
    return (
    <nav className={styles.navbar}>
        <NavLink to={'.'} end className={({ isActive }) => isActive ? styles.activeLink : ''}>All</NavLink>
        <NavLink to={'mens'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Men's Clothing</NavLink>
        <NavLink to={'womans'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Woman's Clothing</NavLink>
        <NavLink to={'electronics'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Electronics</NavLink>
        <NavLink to={'jewelry'} className={({ isActive }) => isActive ? styles.activeLink : ''}>Jewelry</NavLink>
    </nav>
    )
}