import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiArrowUpRight } from "react-icons/fi";
import useProductSearch from "../../hooks/useProductSearch";

const SearchBar = ({ className = "" }) => {
  const { searchTerm, setSearchTerm, suggestions } = useProductSearch();

  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (query = searchTerm) => {
    const value = query.trim();

    if (!value) return;

    navigate(`/products?search=${encodeURIComponent(value)}`);

    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);

      setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }

    if (event.key === "Enter") {
      event.preventDefault();

      if (activeIndex >= 0 && suggestions[activeIndex]) {
        handleSearch(suggestions[activeIndex].name);
      } else {
        handleSearch();
      }
    }

    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSearch();
        }}
        className="flex items-center border border-gray-200 rounded-xl px-4 py-3 focus-within:border-secondary"
      >
        <FiSearch className="text-gray-400 text-xl shrink-0" />

        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search products, stores..."
          className="w-full outline-none px-3 text-sm text-gray-700"
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen && suggestions.length > 0}
          aria-autocomplete="list"
        />

        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-secondary transition-colors"
        >
          Search
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && searchTerm.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-60">
          {suggestions.length > 0 ? (
            <>
              <p className="text-xs font-semibold text-gray-400 px-4 pt-4 pb-2">
                SUGGESTED PRODUCTS
              </p>

              {suggestions.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleSearch(product.name)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    activeIndex === index ? "bg-orange-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FiSearch className="text-gray-400 shrink-0" />

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {product.name}
                      </p>

                      <p className="text-xs text-gray-400">
                        {product.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-semibold text-primary">
                      ₹{product.price}
                    </span>

                    <FiArrowUpRight className="text-gray-400" />
                  </div>
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleSearch()}
                className="w-full text-center text-sm font-semibold text-secondary border-t border-gray-100 py-3 hover:bg-gray-50"
              >
                View all results for "{searchTerm}"
              </button>
            </>
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-sm font-medium text-gray-700">
                No products found
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Try searching for another product
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
