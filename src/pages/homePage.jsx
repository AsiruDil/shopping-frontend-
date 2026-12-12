import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import Home from "./home";
import ProductOverViewPage from "./productOverViewPage";
import CheckoutPage from "./chaeckOut";
import { useCart } from "../context/CartContext";
import CartPage from "./cart";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
 const { cartCount } = useCart();
    


  return (
    <div className="w-full min-h-screen bg-primary font-sans text-secondary">
      {/* Top promo bar */}
      <div className="w-full h-[30px] bg-accent text-white text-xs flex items-center justify-center">
        Free shipping on orders over $99 · 30-day returns
      </div>

      {/* Navbar */}
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className=" mx-auto px-4 h-[60px] flex justify-between items-center">
          {/* Left: menu button + links */}
          <div className="flex items-center gap-6 flex-1">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className="lg:hidden hover:text-accent transition-colors"
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

            <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <Link to="/Flash-Deals" className="hover:text-accent transition-colors">Flash Deals</Link>
              <Link to="/Electronics" className="hover:text-accent transition-colors">Electronics</Link>
              <Link to="/Fashion" className="hover:text-accent transition-colors">Fashion</Link>
              <Link to="/Home-Kitchen" className="hover:text-accent transition-colors">Kitchen</Link>
              <Link to="/Beauty-care" className="hover:text-accent transition-colors">Beauty</Link>
              <Link to="/Sports" className="hover:text-accent transition-colors">Sports</Link>
            </div>
          </div>

          {/* Center: Logo */}
          <Link to="/" className="text-center leading-none">
            <span className="block font-heading font-semibold text-lg tracking-widest">
              AURELIA
            </span>
            <span className="block text-[9px] tracking-[0.3em] text-accent mt-0.5">
              MARKET
            </span>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center justify-end gap-8 flex-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="hover:text-accent transition-colors"
            >
              <FiSearch size={20} />
            </button>
            
            {/* <Link to="/" aria-label="Wishlist" className="hidden sm:block hover:text-accent transition-colors">
              <FiHeart size={20} />
            </Link> */}
            <Link to="/cart" aria-label="Cart" className="relative hover:text-accent transition-colors">
              <FiShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
               {cartCount}

              </span>
            </Link>
            <Link to="/" aria-label="Account" className="hover:text-accent transition-colors">
              <FiUser size={20} />
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-gray-200 bg-primary">
            <div className="max-w-7xl mx-auto px-4 py-3">
              <form className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 bg-white text-sm focus:outline-none focus:border-accent"
                />
              </form>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-3 flex flex-col gap-3 text-sm font-medium">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/Flash-Deals" onClick={() => setMenuOpen(false)} >Flash Deals</Link>
            <Link to="/Electronics" onClick={() => setMenuOpen(false)}>Electronics</Link>
            <Link to="/Fashion" onClick={() => setMenuOpen(false)}>Fashion</Link>
            <Link to="/Home-Kitchen" onClick={() => setMenuOpen(false)}>Home & Kitchen</Link>
            <Link to="/Beauty-care" onClick={() => setMenuOpen(false)}>Beauty & care</Link>
            <Link to="/Sports" onClick={() => setMenuOpen(false)}>Sports</Link>
          </div>
        )}
      </header>

      {/* Page content */}
      <main className="w-full h-[calc(100vh-138px)]">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/Flash-Deals" element={<h1>Flash-Deals page</h1>} />
          <Route path="/Electronics" element={<h1>Electronics page</h1>} />
          <Route path="/Fashion" element={<h1>Fashion page</h1>} />
          <Route path="/Home-Kitchen" element={<h1>Home-Kitchen page</h1>} />
          <Route path="/Beauty-care" element={<h1>Beauty-care page</h1>} />
          <Route path="/Sports" element={<h1>Sports page</h1>} />
        <Route path="/overview/:productId" element={<ProductOverViewPage/>}/>
        <Route path="/cart" element={<CartPage/>}/>
        <Route path="/checkout" element={<CheckoutPage/>}/>
        </Routes>
      </main>
    </div>
  );
}