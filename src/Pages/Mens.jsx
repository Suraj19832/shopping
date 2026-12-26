import React from "react";
import ProductBrowser from "../Components/ProductBrowser";

const MENS_CATEGORIES = ["mens-shirts", "mens-shoes", "mens-watches"];

const Mens = () => (
  <div className="page">
    <h1 className="mb-6 text-3xl font-bold">Mens</h1>
    <ProductBrowser only={MENS_CATEGORIES} />
  </div>
);

export default Mens;
