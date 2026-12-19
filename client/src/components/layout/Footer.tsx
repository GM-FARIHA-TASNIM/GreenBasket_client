import { Link } from "react-router-dom";
import { ShoppingBasket, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-brand-dark">
                <ShoppingBasket size={25} />
              </div>

              <span className="font-heading text-2xl font-bold">
                Green<span className="text-accent">Basket</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-300">
              Fresh groceries, better living. Get your everyday essentials
              delivered to your doorstep with GreenBasket.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-brand-dark"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-brand-dark"
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-brand-dark"
              >
                <FaXTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-bold">Quick Links</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link to="/" className="transition-colors hover:text-accent">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="transition-colors hover:text-accent"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="transition-colors hover:text-accent"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="transition-colors hover:text-accent"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-bold">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  Delivery Information
                </a>
              </li>

              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="transition-colors hover:text-accent">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-bold">
              Get in Touch
            </h3>

            <ul className="space-y-5 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-accent" />
                <span>Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent" />
                <span>support@greenbasket.com</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-accent" />
                <span>Customer Support</span>
              </li>
            </ul>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-brand-dark transition-colors hover:bg-white"
            >
              Explore Shop
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-14 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center">
          <div>
            <h3 className="font-heading text-xl font-bold">
              Stay Fresh with GreenBasket!
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              Get updates about fresh arrivals and special offers.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 self-start rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-accent"
          >
            Start Shopping
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs text-gray-400 md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} GreenBasket. All rights reserved.</p>

          <p>Freshness Delivered with Care 🌿</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
