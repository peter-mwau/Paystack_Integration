import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
    <div className="font-bold text-xl">Paystack Shop</div>
    <div className="space-x-4">
      <Link to="/usd" className="hover:text-blue-400">
        USD Items
      </Link>
      <Link to="/kes" className="hover:text-green-400">
        KES Items
      </Link>
    </div>
  </nav>
);

export default Navbar;
