import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiGlobe,
  FiMoon,
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { useTheme } from "../../context/ThemeContext";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language === "ar";
  const toggleLanguage = () => i18n.changeLanguage(isArabic ? "en" : "ar");

  const navLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.shop"), href: "/shop" },
    { name: t("nav.customOrder"), href: "/custom-order" },
    // { name: t("nav.about"), href: "/about" },
    { name: t("nav.contact"), href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-border px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
        {/* Logo */}
        <div className="w-20 flex items-center">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                isActive
                  ? "relative text-secondary border-b-2 border-secondary pb-1 font-medium transition-all duration-300"
                  : "relative text-text hover:text-secondary pb-1 transition-all duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-[1px] after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Icons */}
        <div className="hidden lg:flex items-center gap-5 text-text">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
            className="flex items-center gap-1 cursor-pointer hover:text-secondary transition-all duration-300"
          >
            <FiGlobe size={20} />
            <span className="text-sm font-medium">{isArabic ? "EN" : "AR"}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`cursor-pointer transition-all duration-300 ${isDark ? "text-secondary" : "hover:text-secondary"}`}
          >
            <FiMoon size={20} />
          </button>

          <FiSearch
            size={20}
            className="cursor-pointer hover:text-secondary transition-all duration-300"
          />

          <Link
            to="/wishlist"
            className="relative cursor-pointer hover:text-secondary transition-all duration-300"
          >
            <FiHeart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative cursor-pointer hover:text-secondary transition-all duration-300"
          >
            <FiShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-text hover:text-secondary transition-all duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden pb-6 flex flex-col gap-4 border-t border-border pt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              end={link.href === "/"}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-secondary font-medium"
                  : "text-text hover:text-secondary transition-all duration-300"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="flex items-center gap-5 text-text pt-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
              className="flex items-center gap-1 cursor-pointer hover:text-secondary transition-all duration-300"
            >
              <FiGlobe size={20} />
              <span className="text-sm font-medium">{isArabic ? "EN" : "AR"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className={`cursor-pointer transition-all duration-300 ${isDark ? "text-secondary" : "hover:text-secondary"}`}
            >
              <FiMoon size={20} />
            </button>

            <FiSearch
              size={20}
              className="cursor-pointer hover:text-secondary transition-all duration-300"
            />

            <Link
              to="/wishlist"
              onClick={() => setIsMenuOpen(false)}
              className="relative cursor-pointer hover:text-secondary transition-all duration-300"
            >
              <FiHeart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="relative cursor-pointer hover:text-secondary transition-all duration-300"
            >
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;