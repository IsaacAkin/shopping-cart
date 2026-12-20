import { createBrowserRouter } from "react-router";
import Home from './pages/Home/Home.jsx';
import Shop from './pages/Shop/Shop.jsx';
import ShopHome from "./pages/Shop/ShopHome.jsx";
import Mens from './pages/Shop/Mens.jsx';
import Womans from './pages/Shop/Womans.jsx';
import Electronics from './pages/Shop/Electronics.jsx';
import Jewelry from './pages/Shop/Jewelry.jsx';
import Cart from './pages/Cart/Cart.jsx';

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