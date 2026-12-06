import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-secondary text-sm font-medium shadow-sm mb-6">
              <FiMapPin />
              Your neighbourhood, delivered
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary leading-tight">
              Shop Local.
              <span className="block text-secondary">Live Better.</span>
            </h1>

            <p className="text-gray-600 mt-6 text-base sm:text-lg leading-8 max-w-lg">
              Discover your favourite local stores and get everyday essentials
              delivered right to your doorstep. Support local businesses while
              shopping smarter.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 rounded-xl font-semibold hover:bg-green-800 transition"
              >
                Start Shopping <FiArrowRight />
              </Link>

              <Link
                to="/stores"
                className="bg-secondary text-surface border border-gray-200 px-7 py-4 rounded-xl font-semibold hover:border-green-700 transition"
              >
                Explore Stores
              </Link>
            </div>

            <div className="flex gap-8 mt-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">100+</h3>
                <p className="text-sm text-gray-500">Local Stores</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">500+</h3>
                <p className="text-sm text-gray-500">Products</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Fast</h3>
                <p className="text-sm text-gray-500">Local Delivery</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-4 bg-green-200 rounded-full blur-3xl opacity-50" />
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
              alt="Fresh vegetables and groceries"
              className="relative w-full h-80 sm:h-112.5 object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-xl shadow-lg">
              <p className="text-sm text-gray-500">Shop smarter</p>
              <p className="font-bold text-gray-900">
                Support Local Businesses ❤️
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
