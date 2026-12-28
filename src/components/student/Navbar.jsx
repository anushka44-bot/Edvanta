import React from "react";
import { Link, useLocation, useMatch } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/react";

const Navbar = () => {
  const isEducatorRoute = useMatch("/educator/*");

  const location = useLocation();
  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();
  const { user } = useUser();

  return (
    <div
      style={{ backgroundColor: "#E9D5FF" }}
      className="relative z-10 flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-[#D8BFF5] py-4"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img
          src={assets.Logo}
          alt="Edvanta Logo"
          className="w-12 h-12 object-contain"
        />

        <span className="text-3xl font-bold tracking-tight text-[#54218C]">
          Edvanta<span className="text-[#A855F7]">.</span>
        </span>
      </Link>

      {/* Navigation */}
      <div className="hidden md:flex items-center gap-7 text-[#49365F]">
        {user && (
          <>
            <button className="hover:text-[#7C3AED] transition">
              Become Educator
            </button>

            <Link
              to="/my-enrollments"
              className="hover:text-[#7C3AED] transition"
            >
              My Enrollments
            </Link>
          </>
        )}

        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-[#7C3AED] text-white px-6 py-2.5 rounded-full hover:bg-[#6D28D9] transition"
          >
            Create Account
          </button>
        )}
      </div>
      {/* For Phone screen */}
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-[#7C3AED]">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs">
          {user && (
            <>
              <button>Become Educator |</button>
              <Link to="/my-enrollments"> My Enrollments</Link>
            </>
          )}
        </div>
        {user ? (
          <UserButton />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
