import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-white tracking-wide"
        >
          JobBoard
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold transition ${
                isActive
                  ? "text-yellow-300"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `font-semibold transition ${
                isActive
                  ? "text-yellow-300"
                  : "text-white hover:text-yellow-300"
              }`
            }
          >
            Jobs
          </NavLink>

          <NavLink
            to="/jobs/create"
            className={({ isActive }) =>
              isActive
                ? "bg-yellow-400 text-blue-900 px-5 py-2 rounded-lg font-semibold shadow"
                : "bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-blue-100 transition"
            }
          >
            Post Job
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;