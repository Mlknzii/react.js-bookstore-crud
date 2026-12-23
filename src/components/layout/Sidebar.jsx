import { Book, ChartAreaIcon, LayoutDashboard, Settings } from "lucide-react";
import { Link } from "react-router";
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen shadow-2xl bg-gray-100 p-4 flex flex-col gap-4">
      <Link className="font-bold text-xl" to="/">
        #
      </Link>
      <nav className="flex flex-col gap-2">
        <Link
          className="hover:bg-gray-200 p-2 rounded flex items-center"
          to="/"
        >
          <LayoutDashboard className="w-5 h-5 ml-2" />
          Store
        </Link>
        <Link
          className="hover:bg-gray-200 p-2 rounded flex items-center"
          to="/books"
        >
          <Settings className="w-5 h-5 ml-2" />
          Settings
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
