import { Badge } from "antd";
import React, { useState } from "react";
// import logo from "../../assets/images/logo.png";
import { CiHeart, CiSearch, CiShoppingCart, CiUser } from "react-icons/ci";
import { IoIosMenu } from "react-icons/io";
import { useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "Shop", link: "/shop" },
  { name: "About", link: "#" },
  { name: "Contact", link: "#" },
  { name: "Orders", link: "#" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="">
      <div className=" flex items-center justify-between py-3 max-w-7xl mx-auto px-4 lg:px-8 border-b border-gray-300">
        {/* Left: Logo + Mobile Menu */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <IoIosMenu />
          </button>

          {/* Logo */}
          <Link href="/">
            <h2 className="font-bold text-xl">Fresh Fruits</h2>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex w-1/2  mx-4">
          <div className="flex items-center w-full border border-gray-200  px-3 py-2 focus-within:ring-2 ring-[#f18c2f] rounded-4xl">
            <CiSearch className="text-xl text-gray-400 mr-2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full outline-none text-sm"
            />
          </div>
        </div>

        {/* Right: Cart & User Icons */}
        <div className="flex items-center gap-4 text-gray-600">
          <button className="relative">
            <CiHeart className="text-2xl" />
          </button>
          |
          <div className="flex items-center gap-2">
            <Badge count={totalQuantity}>
              <button
                onClick={() => navigate("/shopping-cart")}
                className="relative"
              >
                <CiShoppingCart className="text-2xl" />
              </button>
            </Badge>
            <div className="text-xs">
              <h2>Shopping cart</h2>
              <h2 className="font-bold text-green-600">$ 99.00</h2>
            </div>
          </div>
          {/* <button>
            <CiUser className="text-2xl" />
          </button> */}
        </div>
      </div>

      <div className="hidden lg:flex gap-12 text-gray-700 font-medium  justify-center my-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.link}
            className="px-3  hover:text-green-600 font-bold transition group relative overflow-hidden tracking-wider "
          >
            {link.name}
            <span className="w-full inline-block border-2 -translate-x-[110%] group-hover:translate-x-0  transition-all  absolute bottom-0 left-0"></span>
          </NavLink>
        ))}
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 flex flex-col gap-2 text-gray-700 font-medium px-2">
          <NavItems />
          {/* Mobile Search */}
          <div className="flex items-center border rounded-md px-3 py-2 mt-2">
            <CiSearch className="text-xl text-gray-400 mr-2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full outline-none text-sm"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
