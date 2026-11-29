import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { setSelectedOption } from "../../utils/redux/slice/selectedOptionSlice.js"
import { setSignInButton } from "../../utils/redux/slice/signInButtonSlice.js";
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const selectedOption = useSelector((state) => state.selectedOption?.value);
  const profileData = useSelector((state) => state.profileData?.value);
  const logOutButton = useSelector((state) => state.logOutButton?.value);
  const dispatch = useDispatch();

  const profilePic = profileData?.payload?.profilePic || "/profile-logo.png";

  const isSelected = (id) =>
    selectedOption === id || selectedOption?.payload === id;

  return (
    <header className="relative h-20 w-full bg-gray-100 border-b border-gray-200 px-4 sm:px-6 lg:px-10 flex items-center justify-between z-40">
      {/* Brand Logo */}
      <Link
        to="/"
        onClick={() => {
          dispatch(setSelectedOption(1));
          setMobileMenuOpen(false);
        }}
        className="shrink-0"
      >
        <img
          src="/logo.png"
          alt="Logo"
          className="h-16 sm:h-20 lg:h-32 w-auto object-contain cursor-pointer"
        />
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-x-2 lg:gap-x-6">
        <Link to="/" onClick={() => dispatch(setSelectedOption(1))}>
          <span
            className={
              isSelected(1)
                ? "inline-block font-semibold text-sm lg:text-base text-white bg-black rounded-xl px-3.5 lg:px-4 py-2 cursor-pointer transition whitespace-nowrap"
                : "inline-block font-semibold text-sm lg:text-base text-black hover:text-red-600 cursor-pointer transition px-3.5 lg:px-4 py-2 whitespace-nowrap"
            }
          >
            Home
          </span>
        </Link>

        <Link
          to="/blog-creation"
          onClick={() => dispatch(setSelectedOption(4))}
        >
          <span
            className={
              isSelected(4)
                ? "inline-block font-semibold text-sm lg:text-base text-white bg-red-600 rounded-xl px-3.5 lg:px-4 py-2 cursor-pointer transition shadow whitespace-nowrap"
                : "inline-block font-semibold text-sm lg:text-base text-red-600 hover:text-red-700 cursor-pointer transition px-3.5 lg:px-4 py-2 whitespace-nowrap"
            }
          >
            Create Blog
          </span>
        </Link>

        <Link to="/about" onClick={() => dispatch(setSelectedOption(2))}>
          <span
            className={
              isSelected(2)
                ? "inline-block font-semibold text-sm lg:text-base text-white bg-black rounded-xl px-3.5 lg:px-4 py-2 cursor-pointer transition whitespace-nowrap"
                : "inline-block font-semibold text-sm lg:text-base text-black hover:text-red-600 cursor-pointer transition px-3.5 lg:px-4 py-2 whitespace-nowrap"
            }
          >
            About
          </span>
        </Link>

        <Link to="/contact" onClick={() => dispatch(setSelectedOption(3))}>
          <span
            className={
              isSelected(3)
                ? "inline-block font-semibold text-sm lg:text-base text-white bg-black rounded-xl px-3.5 lg:px-4 py-2 cursor-pointer transition whitespace-nowrap"
                : "inline-block font-semibold text-sm lg:text-base text-black hover:text-red-600 cursor-pointer transition px-3.5 lg:px-4 py-2 whitespace-nowrap"
            }
          >
            Contact Us
          </span>
        </Link>
      </nav>

      {/* Right Actions: Auth / Profile + Mobile Menu Button */}
      <div className="flex items-center gap-3 shrink-0">
        {!localStorage.getItem("email") ? (
          <Link to="/signUp" onClick={() => setMobileMenuOpen(false)}>
            <div className="bg-black text-white hover:bg-gray-800 rounded-xl py-2 px-4 sm:px-6 text-sm sm:text-base font-bold cursor-pointer transition whitespace-nowrap">
              Sign In
            </div>
          </Link>
        ) : (
          <div
            onClick={() => {
              if (!logOutButton) dispatch(setSignInButton());
            }}
            className="rounded-full bg-black cursor-pointer hover:ring-2 hover:ring-red-600 transition shrink-0"
            title="Account Profile"
          >
            <img
              src={profilePic}
              alt="Profile"
              className="h-10 w-10 sm:h-11 sm:w-11 border-2 border-black rounded-full object-cover"
              onError={(e) => {
                e.target.src = "/profile-logo.png";
              }}
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-black hover:bg-gray-200 transition cursor-pointer"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden absolute top-20 left-0 w-full bg-gray-100 border-b border-gray-200 shadow-lg px-4 py-4 flex flex-col gap-2 z-50">
          <Link
            to="/"
            onClick={() => {
              dispatch(setSelectedOption(1));
              setMobileMenuOpen(false);
            }}
          >
            <div
              className={
                isSelected(1)
                  ? "w-full font-semibold text-white bg-black rounded-xl px-4 py-2.5 cursor-pointer transition"
                  : "w-full font-semibold text-black hover:text-red-600 cursor-pointer transition px-4 py-2.5"
              }
            >
              Home
            </div>
          </Link>

          <Link
            to="/blog-creation"
            onClick={() => {
              dispatch(setSelectedOption(4));
              setMobileMenuOpen(false);
            }}
          >
            <div
              className={
                isSelected(4)
                  ? "w-full font-semibold text-white bg-red-600 rounded-xl px-4 py-2.5 cursor-pointer transition shadow"
                  : "w-full font-semibold text-red-600 hover:text-red-700 cursor-pointer transition px-4 py-2.5"
              }
            >
              Create Blog
            </div>
          </Link>

          <Link
            to="/about"
            onClick={() => {
              dispatch(setSelectedOption(2));
              setMobileMenuOpen(false);
            }}
          >
            <div
              className={
                isSelected(2)
                  ? "w-full font-semibold text-white bg-black rounded-xl px-4 py-2.5 cursor-pointer transition"
                  : "w-full font-semibold text-black hover:text-red-600 cursor-pointer transition px-4 py-2.5"
              }
            >
              About
            </div>
          </Link>

          <Link
            to="/contact"
            onClick={() => {
              dispatch(setSelectedOption(3));
              setMobileMenuOpen(false);
            }}
          >
            <div
              className={
                isSelected(3)
                  ? "w-full font-semibold text-white bg-black rounded-xl px-4 py-2.5 cursor-pointer transition"
                  : "w-full font-semibold text-black hover:text-red-600 cursor-pointer transition px-4 py-2.5"
              }
            >
              Contact Us
            </div>
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
