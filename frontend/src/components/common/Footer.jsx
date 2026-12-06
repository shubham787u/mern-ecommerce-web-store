import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold text-white">
              Hyper<span className="text-orange-500">local.</span>
            </h2>

            <p className="text-sm text-gray-400 leading-7 mt-4 max-w-xs">
              Your neighbourhood marketplace. Discover local stores, shop your
              favourite products and support local businesses.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-green-500"
              >
                <FiFacebook size={20} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-green-500"
              >
                <FiInstagram size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-green-500">
                <FiTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-green-500">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-green-500">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-green-500">
                  Nearby Stores
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-green-500">
                  Offers
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-green-500">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/contact" className="hover:text-green-500">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-green-500">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-green-500">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-green-500">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-green-500">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">Get in Touch</h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <FiMapPin className="text-green-500 shrink-0" />
                Your Local Neighbourhood
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-green-500 shrink-0" />
                support@hyperlocal.com
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-green-500 shrink-0" />
                +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Hyperlocal. All rights reserved.</p>
          <p>Made with ❤️ for Local Businesses.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
