"use client";
import React from "react";

const Navbar = () => {
  return (
    <>
      <nav
        className="flex justify-between
        items-center px-6 md:px-12 py-4 bg-blue-100 rounded-3xl sticky top-0 z-50"
      >
      
        <h1 className="font-bold text-xl"> Portfolio </h1>

        <div className="flex items-center gap-5 px-12 py-4 rounded-full font-semibold ">
          <a href="#main" className="hover:underline">
            Home
          </a>
          <a href="#about" className="hover:underline ">
            About
          </a>
          <a href="#skills" className="hover:underline">
            Skills
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
