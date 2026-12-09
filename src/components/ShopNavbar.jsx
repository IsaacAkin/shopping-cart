import { NavLink } from 'react-router';

export default function ShopNavbar() {
    return (
    <nav>
        <NavLink to={'.'} end className={({ isActive }) => isActive ? 'active-link' : ''}>All</NavLink>
        <NavLink to={'mens'} className={({ isActive }) => isActive ? 'active-link' : ''}>Men's Clothing</NavLink>
        <NavLink to={'womans'} className={({ isActive }) => isActive ? 'active-link' : ''}>Woman's Clothing</NavLink>
        <NavLink to={'electronics'} className={({ isActive }) => isActive ? 'active-link' : ''}>Electronics</NavLink>
        <NavLink to={'jewelry'} className={({ isActive }) => isActive ? 'active-link' : ''}>Jewelry</NavLink>
    </nav>
    )
}