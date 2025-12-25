// App.js
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { BidProvider } from './Context/BidContext';
import { CartProvider } from './Context/CartContext';
import Header from './Components/Header';
import Home from './Components/Header/Home';
import Productdetail from './Components/Header/Productdetail';
import Sidebar2 from './Components/Header/Sidebar2';
import ProductPage from './Components/Header/Productpage';
import Analytics from './Components/Header/Analytics1';
import Customer from './Components/Header/Customer';
import Addproduct from './Components/Header/Addproduct';
import Login from './Components/Header/Login';
import Register from './Components/Header/Register';
import BidSubmitting from './Components/Header/Bidsubmitting';
import Sidebarbuyer from './Components/Header/Sidebarbuyer';
import Profilebuyer from './Components/Header/Profilebuyer';
import Analyticsbuyer from "./Components/Header/Analyticsbuyer";
import Myorderbuyer from './Components/Header/Myorderbuyer';
import Notification from './Components/Header/Notification';
import Messaging from './Components/Header/Messaging';
import SellerDashboard from './Components/Seller/SellerDashboard';
import IncomingBids from './Components/Seller/IncomingBids';
import SellerOrders from './Components/Seller/SellerOrders';
import SellerProfile from './Components/Seller/SellerProfile';
import BuyerDashboard from './Components/Buyer/BuyerDashboard';
import MyBids from './Components/Buyer/MyBids';
import SavedItems from './Components/Buyer/SavedItems';
import CategoryPage from "./Components/Header/CategoryPage";
import CartPage from "./Components/Header/CartPage";
import SearchResults from "./Components/Header/SearchResults";
import Electronics from "./Components/Header/Electronics/Electronics";
import ElectronicsCategoryPage from "./Components/Header/Electronics/ElectronicsCategoryPage";
import HomeLiving from "./Components/Header/HomeLiving/HomeLiving";
import HomeLivingCategoryPage from "./Components/Header/HomeLiving/HomeLivingCategoryPage";
import BeautyCare from "./Components/Header/BeautyCare/BeautyCare";
import BeautyCareCategoryPage from "./Components/Header/BeautyCare/BeautyCareCategoryPage";
import SportsOutdoors from "./Components/Header/SportsOutdoors/SportsOutdoors";
import SportsOutdoorsCategoryPage from "./Components/Header/SportsOutdoors/SportsOutdoorsCategoryPage";
import Groceries from "./Components/Header/Groceries/Groceries";
import GroceriesCategoryPage from "./Components/Header/Groceries/GroceriesCategoryPage";
import Fashion from "./Components/Header/Fashion/Fashion";
import FashionCategoryPage from "./Components/Header/Fashion/FashionCategoryPage";

function AppShell() {
  const location = useLocation();
  const hideChrome = location.pathname === '/login' || location.pathname === '/register';
  return (
    <>
      {!hideChrome && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/messaging" element={<Messaging />} />
        <Route path="/productdetail/:id" element={<Productdetail />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/electronics/:slug" element={<ElectronicsCategoryPage />} />
        <Route path="/home-living" element={<HomeLiving />} />
        <Route path="/home-living/:slug" element={<HomeLivingCategoryPage />} />
        <Route path="/beauty-care" element={<BeautyCare />} />
        <Route path="/beauty-care/:slug" element={<BeautyCareCategoryPage />} />
        <Route path="/sports-outdoors" element={<SportsOutdoors />} />
        <Route path="/sports-outdoors/:slug" element={<SportsOutdoorsCategoryPage />} />
        <Route path="/groceries" element={<Groceries />} />
        <Route path="/groceries/:slug" element={<GroceriesCategoryPage />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/fashion/:slug" element={<FashionCategoryPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/bidsubmitting" element={<BidSubmitting />} /> // Bid Submitting
        {/* Buyer Central Routes */}
        <Route path="/buyeradmin" element={<Sidebarbuyer />}>
          <Route index element={<BuyerDashboard />} />
          <Route path="dashboard" element={<BuyerDashboard />} />
          <Route path="myordersbuyer" element={<Myorderbuyer />} />
          <Route path="my-bids" element={<MyBids />} />
          <Route path="analyticsbuyer" element={<Analyticsbuyer />} />
          <Route path="saved" element={<SavedItems />} />
          <Route path="profilebuyer" element={<Profilebuyer />} />
        </Route>

        {/* Seller Panel Routes */}
        <Route path="/selleradmin" element={<Sidebar2 />}>
          <Route index element={<SellerDashboard />} />
          <Route path="dashboard" element={<SellerDashboard />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="incoming-bids" element={<IncomingBids />} />
          <Route path="orders" element={<SellerOrders />} />
          <Route path="customers" element={<Customer />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="profile" element={<SellerProfile />} />
          <Route path="addproduct" element={<Addproduct />} />
        </Route>

      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BidProvider>
      <CartProvider>
        <Router>
          <AppShell />
        </Router>
      </CartProvider>
    </BidProvider>
  );
}


