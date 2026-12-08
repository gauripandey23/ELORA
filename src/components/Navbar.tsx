import { useState } from "react";
import { Search, UserRound, ShoppingBag, Heart, X, Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();
  const wishlistCount = wishlistItems.length;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-[#F8F6F1] w-full relative z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-5 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-stone-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Logo */}
        <Link
          className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-stone-800"
          to="/"
          onClick={closeMenu}
        >
          ELORA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm text-stone-600">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/track-order">Track Order</Link>
        </div>

        {/* Navbar Icons */}
        <div className="flex items-center gap-4 md:gap-5 text-stone-700">
          {/* Search */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* Profile */}
          <Link to={isLoggedIn ? "/profile" : "/login"} aria-label="Profile">
            <UserRound size={20} />
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} items`}
            className="relative"
          >
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-stone-800 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`Shopping Bag, ${totalItems} items`}
            className="relative"
          >
            <ShoppingBag size={20} />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-stone-800 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#F8F6F1] border-t border-stone-200 px-6 py-5 flex flex-col gap-5 text-stone-700 text-sm">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/products" onClick={closeMenu}>
            Shop
          </Link>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
          <Link to="/track-order" onClick={closeMenu}>
            Track Order
          </Link>
        </div>
      )}

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="max-w-7xl mx-auto px-5 md:px-6 pb-5">
          <div className="flex items-center border-b border-stone-400 py-3">
            <Search size={20} className="text-stone-500" />

            <input
              type="text"
              placeholder="Search skincare products..."
              value={searchQuery}
              onChange={(e) => {
                const value = e.target.value;
                setSearchQuery(value);
                navigate(`/products?search=${encodeURIComponent(value)}`);
              }}
              className="w-full bg-transparent outline-none px-3 text-stone-800"
              autoFocus
            />

            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
                navigate("/products", { replace: true });
              }}
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
