import {
  FiCoffee,
  FiHeart,
  FiSmartphone,
  FiShoppingBag,
  FiGift,
} from "react-icons/fi";
import { FaShoppingBasket } from "react-icons/fa";

const categories = [
  {
    name: "Groceries",
    icon: FaShoppingBasket,
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Food & Drinks",
    icon: FiCoffee,
    color: "bg-orange-100 text-orange-600",
  },
  { name: "Healthcare", icon: FiHeart, color: "bg-red-100 text-red-600" },
  {
    name: "Electronics",
    icon: FiSmartphone,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Fashion",
    icon: FiShoppingBag,
    color: "bg-purple-100 text-purple-600",
  },
  { name: "Gifts", icon: FiGift, color: "bg-pink-100 text-pink-600" },
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-secondary font-semibold text-sm">EXPLORE</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            Shop by Category
          </h2>
          <p className="text-gray-500 mt-2">
            Everything you need, just around the corner.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="group border border-gray-100 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer"
            >
              <div
                className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${category.color}`}
              >
                <Icon size={30} />
              </div>

              <h3 className="mt-4 font-semibold text-gray-800 text-sm">
                {category.name}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;
