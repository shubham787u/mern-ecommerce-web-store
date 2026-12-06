import { useMemo, useState } from "react";
import { products } from "../data/products";

const useProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const suggestions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) => {
        return (
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
        );
      })
      .slice(0, 5);
  }, [searchTerm]);

  return {
    searchTerm,
    setSearchTerm,
    suggestions,
  };
};

export default useProductSearch;
