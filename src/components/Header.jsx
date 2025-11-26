import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";

function Header() {
  const { loggedinUser, logoutUser, loading } = use(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        // Logout Successfull
        Swal.fire({
          title: "Logged Out Successfully!",
          showClass: {
            popup: `
                        animate__animated
                        animate__fadeInUp
                        animate__faster
                      `,
          },
          hideClass: {
            popup: `
                        animate__animated
                        animate__fadeOutDown
                        animate__faster
                      `,
          },
        });

        navigate("/login");
      })
      .catch((error) => {
        // Error
        console.log(error);
      });
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm w-10/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/allrecipes">All Recipes</Link>
              </li>

              <li>
                <Link to="/addrecipe">Add Recipe</Link>
              </li>

              <li>
                <Link to="/myrecipes">My Recipes</Link>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Recipedia</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/allrecipes">All Recipes</Link>
            </li>

            <li>
              <Link to="/addrecipe">Add Recipe</Link>
            </li>

            <li>
              <Link to="/myrecipes">My Recipes</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          {/* start */}

          {loggedinUser ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={loggedinUser.photoURL}
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a>{loggedinUser.displayName}</a>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline btn-error mt-3"
                  >
                    <Link to="/login">Logout</Link>
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div>
              <button className="btn btn-info mr-4">
                <Link to="/login">Login</Link>
              </button>
              <button className="btn btn-outline btn-success">
                {" "}
                <Link to="/register">Register</Link>
              </button>
            </div>
          )}

          {/* end */}
        </div>
      </div>
    </>
  );
}

export default Header;
