import { useNavigate } from "react-router-dom";

const Li = () => {
  return (
    <>
      <li>
        <a>Home</a>
      </li>
      <li>
        <a>Plants</a>
      </li>
      <li>
        <a>My Profile</a>
      </li>
    </>
  );
};

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar bg-green-50 text-green-900 shadow-md">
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
        <a className="btn btn-ghost normal-case text-2xl font-bold text-green-700">
          GreenNest
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-green-900 font-medium">
          <Li />
        </ul>
      </div>
      <div className="navbar-end gap-2">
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
        <details className="dropdown dropdown-end">
          <summary className="btn btn-circle avatar bg-white border border-green-300 hover:border-green-600">
            <img
              className="rounded-full"
              src="https://i.pravatar.cc/50"
              alt="User Avatar"
            />
          </summary>
          <ul className="menu dropdown-content mt-3 p-2 shadow bg-white rounded-xl w-52 text-green-900">
            <li>
              <a className="hover:bg-green-100">Display Name</a>
            </li>
            <li>
              <a className="hover:bg-green-100">Logout</a>
            </li>
          </ul>
        </details>
      </div>
    </div>
  );
};

export default Navbar;
