import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingBasket,
  ShoppingCart,
  Menu,
  X,
  UserRound,
  LayoutDashboard,
} from "lucide-react";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const { cartCount } = useCart();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? "text-brand" : "text-gray-600 hover:text-brand"
    }`;

  const closeMobileMenu = () => setMobileMenu(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={closeMobileMenu}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
            <ShoppingBasket size={25} />
          </div>

          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-brand-dark">
              GreenBasket
            </h1>
            <p className="text-[10px] font-medium tracking-widest text-gray-500">
              FRESHNESS DELIVERED
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkStyle}>
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/cart"
            className="relative rounded-full p-2.5 text-gray-700 transition hover:bg-brand-light hover:text-brand"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            <UserRound size={17} />
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/cart"
            className="relative rounded-lg p-2 text-gray-700 hover:bg-brand-light"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobileMenu}
                className={linkStyle}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/dashboard"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 font-semibold text-gray-700"
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              to="/login"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 font-semibold text-gray-700"
            >
              <UserRound size={18} />
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMobileMenu}
              className="rounded-full bg-brand px-5 py-3 text-center font-semibold text-white"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
