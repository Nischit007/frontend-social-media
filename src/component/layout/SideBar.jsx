import { Newspaper, FileText } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-800">
        <h1 className="text-2xl font-bold tracking-wide">
          CMS Admin
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          <li>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 bg-blue-600 cursor-pointer">
              <Newspaper size={20} />
              <span className="font-medium">Blogs</span>
            </div>
          </li>

          <li>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer transition-all duration-200">
              <FileText size={20} />
              <span className="font-medium">Posts</span>
            </div>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 p-4 text-center text-sm text-slate-400">
        © 2026 CMS Admin
      </div>
    </aside>
  );
}