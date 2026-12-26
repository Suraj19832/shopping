import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Footer = () => {
  const { user } = useAuth();
  const columns = [
    {
      title: "Shop",
      links: [
        { to: "/products", label: "All products" },
        { to: "/mens", label: "Mens" },
        { to: "/products?sort=rating", label: "Top rated" },
      ],
    },
    {
      title: "Company",
      links: [{ to: "/about", label: "About us" }],
    },
    {
      title: "Account",
      links: [
        ...(user
          ? [{ to: "/profile", label: "Profile" }]
          : [
              { to: "/signin", label: "Sign in" },
              { to: "/signup", label: "Sign up" },
            ]),
        { to: "/cartItems", label: "Cart" },
      ],
    },
  ];

  return (
    <footer className="mt-10 bg-black py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-4 sm:px-6 md:flex-row">
        <div>
          <p className="text-lg font-extrabold">
            E-<span className="text-orange-500">COMMERCE</span>
          </p>
          <p className="mt-4 text-sm text-gray-400">
            &copy; {new Date().getFullYear()} All Rights Reserved. @Suraj
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-4 font-semibold">{title}</h2>
              <ul className="space-y-3 text-sm text-gray-400">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
