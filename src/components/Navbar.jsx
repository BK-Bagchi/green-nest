import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Li = () => {
  return (
    <>
      <li>
        <NavLink to="/" className="bg-transparent! hover:bg-green-50">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/plants" className="bg-transparent! hover:bg-green-50">
          Plants
        </NavLink>
      </li>
      <li>
        <NavLink to="/profile" className="bg-transparent! hover:bg-green-50">
          My Profile
        </NavLink>
      </li>
    </>
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="navbar bg-green-50 text-green-900 shadow-lg  bg-linear-to-br from-[#FAFAFA] to-[#FFFFFF] font-sub">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white text-green-900 rounded-xl mt-3 w-52 p-2 shadow-lg"
          >
            <Li />
          </ul>
        </div>
        <Link
          to="/"
          className="btn btn-ghost normal-case text-2xl font-main font-bold text-green-700 hover:bg-white hover:text-green-700 hover:border-none hover:shadow-none transition-all duration-300"
        >
          Green<span className="text-lime-400">Nest</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-green-900 font-medium">
          <Li />
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {!user ? (
          <>
            <button
              className="btn btn-outline btn-success px-4"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="btn btn-success px-4 text-white"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </>
        ) : (
          <details className="dropdown dropdown-end">
            <summary className="btn btn-circle avatar bg-white border border-green-300 hover:border-green-600">
              <img
                className="rounded-full"
                src={user.photoURL || "https://i.pravatar.cc/50"}
                alt="User Avatar"
              />
            </summary>
            <ul className="menu dropdown-content mt-3 p-2 shadow bg-white rounded-xl w-52 text-green-900">
              <li>
                <a className="hover:bg-green-100 font-bold">
                  {user.displayName}
                </a>
              </li>
              <li>
                <a className="hover:bg-green-100" onClick={logout}>
                  Logout
                </a>
              </li>
            </ul>
          </details>
        )}
      </div>
    </div>
  );
};

export default Navbar;
