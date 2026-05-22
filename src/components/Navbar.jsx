import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Startup Ideas", path: "/startup-ideas" },
  { label: "Grants", path: "/grants" },
  { label: "Investors", path: "/investors" },
  { label: "Community", path: "/community" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
]

const linkClass = ({ isActive }) =>
  `cursor-pointer hover:text-purple-400 ${isActive ? "text-purple-400" : ""}`

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-black/50 backdrop-blur-md text-white px-8 py-4 flex justify-between items-center border-b border-white/10">
      <Link to="/" className="text-2xl font-bold text-purple-500 hover:text-purple-400">
        Akka Startup
      </Link>

      <ul className="flex gap-6">
        {navLinks.map(({ label, path }) => (
          <li key={path}>
            <NavLink to={path} className={linkClass} end={path === "/"}>
              {label}
            </NavLink>
          </li>
        ))}
        {user && (
          <li>
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
          </li>
        )}
      </ul>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="text-sm text-gray-400 hidden sm:inline">
              Hi, <span className="text-white">{user.name.split(" ")[0]}</span>
            </span>
            <button
              type="button"
              onClick={logout}
              className="akka-btn-outline px-5 py-2 rounded-lg border border-white/30 hover:bg-white/10 text-sm"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="akka-btn-outline px-5 py-2 rounded-lg border border-white hover:bg-white hover:text-black"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="akka-btn bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
