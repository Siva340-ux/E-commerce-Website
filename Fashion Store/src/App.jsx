import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FeaturedProducts from "./Components/FeaturedProducts";
import Categories from "./Components/Categories";
import Footer from "./Components/Footer";
import BackToTop from "./Components/BacktoTop";
import PromoBanner from "./Components/PromoBanner";
import { CartProvider } from "./Context/CartContext"; // make sure folder name is 'context'
import CartPage from "./Pages/CartPage";
import Shop from "./Pages/Shop";
import ProductCard from "./Components/Productcard"
import CategoriesPage from "./Pages/Categories";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Home from "./Pages/Home";









export default function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <PromoBanner />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
        <ProductCard />
        <Footer />
        <BackToTop />
      </Router>
    </CartProvider>
  );
}
