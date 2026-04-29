"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi"; // Simple, clean icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="border-b px-4 bg-white sticky top-0 z-50">
      <nav className="flex justify-between items-center py-4 max-w-7xl mx-auto w-full">

        {/* --- Logo Section --- */}
        <div className="flex gap-2 items-center">
          <Image
            src={"/logo.png"}
            alt="logo"
            loading="eager"
            width={32}
            height={32}
            className="object-contain"
          />
          <h3 className="font-bold text-xl tracking-tighter">pixgen.</h3>
        </div>

        {/* --- Desktop Links (Hidden on Mobile) --- */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <li className="hover:text-black transition-colors">
            <Link href={"/"}>Home</Link>
          </li>
          <li className="hover:text-black transition-colors">
            <Link href={"/all-photos"}>All Photos</Link>
          </li>
          <li className="hover:text-black transition-colors">
            <Link href={"/pricing"}>Pricing</Link>
          </li>
          <li className="hover:text-black transition-colors">
            <Link href={"/profile"}>Profile</Link>
          </li>
        </ul>

        {/* --- Desktop Auth Buttons (Hidden on Mobile) --- */}
        <div className="hidden md:flex items-center gap-4">
          <Link href={"/signin"} className="text-sm font-medium px-4 py-2 hover:text-black">
            SignIn
          </Link>
          <Link
            href={"/signup"}
            className="text-sm font-medium bg-black text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all"
          >
            SignUp
          </Link>
        </div>

        {/* --- Mobile Toggle Button --- */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="text-2xl transition-all p-1"
          >
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </nav>

      {/* --- Mobile Menu Dropdown --- */}
      {isOpen && (
        <div className="md:hidden absolute top-18.25 left-0 w-full
         bg-white border-b shadow-sm animate-in fade-in 
         slide-in-from-top-1 duration-200">
          <ul className="flex flex-col p-6 gap-5 text-lg font-medium">
            <li><Link href={"/"} onClick={toggleMenu}>Home</Link></li>
            <li><Link href={"/all-photos"} onClick={toggleMenu}>All Photos</Link></li>
            <li><Link href={"/pricing"} onClick={toggleMenu}>Pricing</Link></li>
            <li><Link href={"/profile"} onClick={toggleMenu}>Profile</Link></li>
            <div className="h-px bg-gray-100 w-full my-2"></div>
            <div className="flex flex-col gap-4">
              <Link
                href={"/signin"}
                onClick={toggleMenu}
                className="w-full py-3 text-center border border-gray-200 rounded-xl"
              >
                SignIn
              </Link>
              <Link
                href={"/signup"}
                onClick={toggleMenu}
                className="w-full py-3 text-center bg-black text-white rounded-xl"
              >
                SignUp
              </Link>
            </div>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;