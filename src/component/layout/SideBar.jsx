import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import BlogContext from "../../hook/BlogContext.jsx";
import { menuItems } from "../../data/menuItem.js";
import { LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  const { selected, changeSelected } = useContext(BlogContext);

  function handleClick(id, nav) {
    changeSelected(id);
    navigate(`/${nav}`);
  }

  function handleLogout() {
    localStorage.removeItem("isAuthenticated");
    navigate("/auth", { replace: true });
  }

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-wide">
          CMS Admin
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id} onClick={() => handleClick(item.id, item.nav)}>
              <div
                className={`flex items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition ${
                  selected === item.id
                    ? "bg-blue-500"
                    : "hover:bg-slate-800"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="px-4 pb-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-medium"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 p-4 text-center text-sm text-slate-400">
        © 2026 CMS Admin
      </div>
    </aside>
  );
}