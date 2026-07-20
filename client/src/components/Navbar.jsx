import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <Link to="/contacts" className="text-xl font-bold text-indigo-600">
        Contaqo
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <button
            onClick={logout}
            className="text-sm text-slate-600 hover:text-red-500 transition-colors"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="text-sm text-slate-600 hover:text-indigo-600">
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
