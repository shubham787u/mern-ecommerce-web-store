import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiSearch,
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiMenu,
} from "react-icons/fi";
import useCurrentLocation from "../../hooks/useCurrentLocation";
import SearchBar from "../products/SearchBar.jsx";
const Header = () => {
  const { address, loading, error, retry } = useCurrentLocation();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top delivery information */}
      <div className="bg-primary text-white text-center py-2 text-xs sm:text-sm">
        Free delivery on your first order above ₹299!
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-4">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-primary">
              Hyper<span className="text-secondary">local.</span>
            </h1>
            <p className="text-[10px] text-gray-500 tracking-wider">
              YOUR LOCAL MARKETPLACE
            </p>
          </Link>

          {/* Location */}
          <button
            onClick={retry}
            className="hidden md:flex items-center gap-2 text-left hover:cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
          >
            <FiMapPin className="text-secondary text-xl" />
            <div className="max-w-55 truncate">
              <p className="text-xs text-gray-500">Deliver to</p>
              <p className="text-sm font-semibold text-gray-800">
                {loading
                  ? "Detecting location..."
                  : address || "Select your location"}
              </p>
              {error && (
                <p className="text-xs text-red-500 truncate">{error}</p>
              )}
            </div>
          </button>

          {/* Search */}
          {/* Desktop Search */}
          <SearchBar className="hidden sm:block flex-1 max-w-xl" />

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/wishlist"
              className="hidden lg:flex flex-col items-center text-gray-600 hover:text-secondary"
            >
              <FiHeart size={21} />
              <span className="text-xs mt-1">Wishlist</span>
            </Link>

            <Link
              to="/login"
              className="hidden sm:flex flex-col items-center text-gray-600 hover:text-secondary"
            >
              <FiUser size={21} />
              <span className="text-xs mt-1">Account</span>
            </Link>

            <Link
              to="/cart"
              className="relative flex flex-col items-center text-gray-700 hover:text-secondary"
            >
              <FiShoppingCart size={23} />
              <span className="text-xs mt-1">Cart</span>
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            <button className="sm:hidden text-gray-700">
              <FiMenu size={25} />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-4">
          <div className="flex items-center border border-gray-200 rounded-xl px-3 py-3">
            <FiSearch className="text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search products and stores..."
              className="w-full outline-none px-2 text-sm"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 border-t border-gray-100 py-3 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-secondary">
            Home
          </Link>
          <Link to="/products" className="hover:text-secondary">
            All Products
          </Link>
          <Link to="/stores" className="hover:text-secondary">
            Nearby Stores
          </Link>
          <Link to="/offers" className="hover:text-secondary">
            Offers
          </Link>
          <Link to="/about" className="hover:text-secondary">
            About Us
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
