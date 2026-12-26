import React, { useEffect, useState } from "react";
import { GrCart } from "react-icons/gr";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross1 } from "react-icons/rx";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const mainLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "All Products" },
  { to: "/mens", label: "Mens" },
  { to: "/about", label: "About" },
];

const linkClass = ({ isActive }) =>
  `border-b-2 py-1 transition-colors hover:text-orange-600 ${
    isActive ? "border-orange-500" : "border-transparent"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { count } = useCart();
  const { user } = useAuth();

  useEffect(() => setOpen(false), [pathname]);

  const accountLinks = user
    ? [{ to: "/profile", label: "Profile" }]
    : [
        { to: "/signin", label: "Sign In" },
        { to: "/signup", label: "Sign Up" },
      ];

  const renderLinks = (links) =>
    links.map(({ to, label }) => (
      <NavLink
        key={to}
        to={to}
        end
        className={linkClass}
        onClick={() => setOpen(false)}
      >
        {label}
      </NavLink>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white font-semibold">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-extrabold sm:text-xl">
          E-<span className="text-orange-500">COMMERCE</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {renderLinks(mainLinks)}
        </nav>

        <div className="flex items-center gap-5">
          <nav aria-label="Account" className="hidden gap-5 md:flex">
            {renderLinks(accountLinks)}
          </nav>
          <Link
            to="/cartItems"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative p-1"
          >
            <GrCart size={24} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-2 -top-1 min-w-[20px] rounded-full bg-orange-500 px-1 text-center text-xs leading-5 text-black">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="p-1 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <RxCross1 size={24} /> : <GiHamburgerMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full flex flex-col items-start gap-4 border-b border-gray-200 bg-white px-4 py-5 text-lg shadow-lg md:hidden"
        >
          {renderLinks([...mainLinks, ...accountLinks])}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
