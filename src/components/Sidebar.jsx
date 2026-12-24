import { NavLink } from "react-router-dom";
import { FileText } from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-10">
        EMS
      </h1>

      <nav className="space-y-4">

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
          <span>Reports</span>
       </NavLink>
        
        <p className="text-slate-300">Settings</p>

      </nav>
    </aside>
  );
}

export default Sidebar;