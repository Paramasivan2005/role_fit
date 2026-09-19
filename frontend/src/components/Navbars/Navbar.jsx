import React, { useState, useEffect } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import axios from "axios";
import NavigationLink from "../NavigationComponents/NavigationLink";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get(
          `${window.location.origin}/api/auth/get-session`,
          {
            withCredentials: true,
          },
        );
        setUser(response.data?.user ?? null);
      } catch (error) {
        console.error("Authentication Error: ", error);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleHamburger = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="shadow-md fixed top-0 left-0 w-full z-50 bg-white">
      <div className="w-9/10 md:w-[85%] flex justify-between mx-auto items-center py-4">
        {/* Logo */}
        <div>
          <NavigationLink
            to="/"
            className="outfit font-semibold text-blue-600 text-2xl md:text-3xl cursor-pointer"
          >
            Role_Fit
          </NavigationLink>
        </div>

        {/* Lists */}
        <div>
          <ul className="hidden text-slate-700 md:flex gap-5">
            <NavigationLink
              to={"features"}
              className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
            >
              Features
            </NavigationLink>

            <NavigationLink
              to={"templates"}
              className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
            >
              Templates
            </NavigationLink>

            <NavigationLink
              to="/#pricing"
              className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
            >
              Pricing
            </NavigationLink>
          </ul>
        </div>

        {/* Buttons */}
        <div>
          <div className="flex gap-5 items-center">
            {/* Login */}
            {authLoading ? (
              <div className="h-9 w-28 rounded-md bg-slate-200 animate-pulse" />
            ) : user ? (
              <NavigationLink
                to="/dashboard"
                className="hidden md:block text-nowrap outfit bg-blue-600 hover:bg-blue-500 duration-300 cursor-pointer px-3 py-1 md:px-5 md:py-1.5 rounded-md text-white"
              >
                Dashboard
              </NavigationLink>
            ) : (
              <>
                <NavigationLink
                  to="/login"
                  className="hidden md:block border outfit border-black/30 px-5 py-1.5 rounded-md hover:bg-slate-200 cursor-pointer duration-300"
                >
                  Login
                </NavigationLink>

                <NavigationLink
                  to="/signup"
                  className="text-nowrap outfit bg-blue-600 hover:bg-blue-500 duration-300 cursor-pointer px-3 py-1 md:px-5 md:py-1.5 rounded-md text-white"
                >
                  Get Started
                </NavigationLink>
              </>
            )}

            {/* Mobile Menu */}
            {isOpen ? (
              <AiOutlineClose
                onClick={handleClose}
                className="block md:hidden text-xl cursor-pointer"
              />
            ) : (
              <RxHamburgerMenu
                onClick={handleHamburger}
                className="block md:hidden text-xl cursor-pointer"
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden drop-shadow-2xl z-10 absolute top-full left-0 w-full
        flex flex-col gap-2 bg-slate-100 overflow-hidden
        transition-all duration-400 ease-in-out
        ${isOpen ? "max-h-75 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="text-slate-700 flex flex-col gap-2 p-3">
          <NavigationLink
            to={"features"}
            className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
          >
            Features
          </NavigationLink>

          <NavigationLink
            to={"templates"}
            className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
          >
            Templates
          </NavigationLink>

          <NavigationLink
            to={"/#pricing"}
            className="cursor-pointer px-4 py-1 rounded-2xl hover:bg-slate-50 hover:text-blue-500 duration-200"
          >
            Pricing
          </NavigationLink>
        </ul>

        {authLoading ? (
          <div className="mx-3 mb-3 h-9 rounded-md bg-slate-200 animate-pulse" />
        ) : user ? (
          <NavigationLink
            to="/dashboard"
            onClick={handleClose}
            className="mx-3 mb-3 text-center outfit border px-5 py-1.5 rounded-md text-white bg-blue-600 cursor-pointer"
          >
            Dashboard
          </NavigationLink>
        ) : (
          <NavigationLink
            to="/login"
            onClick={handleClose}
            className="mx-3 mb-3 text-center outfit border px-5 py-1.5 rounded-md text-white bg-blue-600 cursor-pointer"
          >
            Login
          </NavigationLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
