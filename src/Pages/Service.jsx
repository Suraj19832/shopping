import React from "react";
import { FaShippingFast } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { GiReturnArrow } from "react-icons/gi";
import { RiSecurePaymentLine } from "react-icons/ri";

const services = [
  { icon: FaShippingFast, label: "FAST SHIPPING" },
  { icon: MdVerified, label: "AUTHENTIC PRODUCTS" },
  { icon: GiReturnArrow, label: "EASY RETURN" },
  { icon: RiSecurePaymentLine, label: "CASH ON DELIVERY" },
];

const Service = () => (
  <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
    {services.map(({ icon: Icon, label }) => (
      <li
        key={label}
        className="flex flex-col items-center gap-2 rounded-xl bg-red-600 px-4 py-6 text-center text-sm font-bold text-white"
      >
        <Icon size={26} aria-hidden="true" />
        {label}
      </li>
    ))}
  </ul>
);

export default Service;
