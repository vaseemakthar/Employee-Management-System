
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-slate-900 text-white p-5 flex flex-col">
      <h1 className="text-2xl font-bold mb-10">
        EMS
      </h1>

      <nav className="space-y-4 flex-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "block text-blue-400 font-semibold"
              : "block text-slate-300 hover:text-white"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/employees"
          className={({ isActive }) =>
            isActive
              ? "block text-blue-400 font-semibold"
              : "block text-slate-300 hover:text-white"
          }
        >
          Employees
        </NavLink>

        <NavLink
          to="/departments"
          className={({ isActive }) =>
            isActive
              ? "block text-blue-400 font-semibold"
              : "block text-slate-300 hover:text-white"
          }
        >
          Departments
        </NavLink>

        <NavLink
          to="/reports"
          className={({ isActive }) =>
            isActive
              ? "block text-blue-400 font-semibold"
              : "block text-slate-300 hover:text-white"
          }
        >
          Reports
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive
              ? "block text-blue-400 font-semibold"
              : "block text-slate-300 hover:text-white"
          }
        >
          Settings
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800 hover:text-red-300 transition"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
