import { createBrowserRouter } from "react-router";
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ShopHome from "./pages/ShopHome.jsx";
import Mens from './pages/Mens.jsx';
import Womans from './pages/Womans.jsx';
import Electronics from './pages/Electronics.jsx';
import Jewelry from './pages/Jewelry.jsx';
import Cart from './pages/Cart.jsx';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Home,
    },
    {
        path: 'shop',
        Component: Shop,
        children: [
            { index: true, Component: ShopHome },
            { path: 'mens', Component: Mens },
            { path: 'womans', Component: Womans },
            { path: 'electronics', Component: Electronics },
            { path: 'jewelry', Component: Jewelry }
        ]
    },
    {
        path: 'cart',
        Component: Cart
    }
]);