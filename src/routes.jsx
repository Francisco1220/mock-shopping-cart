import App from "./App";
import Shop from "./Components/Shop/Shop.jsx";
import Cart from "./Components/Cart/Cart.jsx";
import ShopItems from "./Components/Shop/ShopItems.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
  },
  {
    path: "shop",
    element: <Shop />,
    children: [
      {index: true, element: <ShopItems/>},
      {path: "cart", element: <Cart/>}
    ]
  },
];

export default routes;