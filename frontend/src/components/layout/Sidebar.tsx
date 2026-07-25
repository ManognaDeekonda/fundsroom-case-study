import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiBox,
  FiFileText,
  FiTrendingUp,
} from "react-icons/fi";

const Sidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid size={20} />,
    },
    {
      name: "Customers",
      path: "/customers",
      icon: <FiUsers size={20} />,
    },
    {
      name: "Products",
      path: "/products",
      icon: <FiBox size={20} />,
    },
    {
      name: "Challans",
      path: "/challans",
      icon: <FiFileText size={20} />,
    },
    {
      name: "Sales",
      path: "/sales-report",
      icon: <FiTrendingUp size={20} />,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        Fundsroom ERP
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;