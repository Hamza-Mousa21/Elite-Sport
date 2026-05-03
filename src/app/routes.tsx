import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Categories } from "./pages/Categories";
import { Search } from "./pages/Search";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";
import { Login } from "./pages/Login";
import { ProfileOverview } from "./pages/ProfileOverview";
import { AccountInfo } from "./pages/AccountInfo";
import { DeliveryAddresses } from "./pages/DeliveryAddresses";
import { Orders } from "./pages/Orders";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "categories", Component: Categories },
      { path: "search", Component: Search },
      { path: "product/:id", Component: ProductDetails },
      { path: "cart", Component: Cart },
      { path: "login", Component: Login },
      { path: "profile", Component: ProfileOverview },
      { path: "profile/account", Component: AccountInfo },
      { path: "profile/addresses", Component: DeliveryAddresses },
      { path: "profile/orders", Component: Orders },
      { path: "*", Component: NotFound },
    ],
  },
]);
