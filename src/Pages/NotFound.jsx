import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="page py-24 text-center">
    <h1 className="text-3xl font-bold">Page not found</h1>
    <p className="mt-3 text-gray-600">
      The page may have moved, or the link may be wrong.
    </p>
    <Link to="/products" className="btn-primary mt-6">
      Browse products
    </Link>
  </div>
);

export default NotFound;
