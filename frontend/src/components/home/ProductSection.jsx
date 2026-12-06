import { Link } from "react-router-dom";

import ProductCard from "../products/ProductCard";
import { products } from "../../data/products";

const ProductSection = () => {
  return (
    <section className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-secondary text-sm font-semibold">
              CUSTOMER FAVOURITES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mt-2">
              Popular Products
            </h2>
            <p className="text-gray-500 mt-2">
              Handpicked products from your local stores.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden sm:block text-primary font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
