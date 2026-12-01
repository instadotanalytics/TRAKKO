import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  MessageSquare,
  CalendarCheck,
  FileText,
  Tags,
  Mail,
  UserCircle,
  Settings,
  LogOut,
  X,
  Globe,
  ChevronRight,
} from "lucide-react";

const menuGroups = [
  {
    title: "MAIN MENU",
    items: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Employees",
        path: "/admin/employees",
        icon: Users,
      },
    ],
  },
  {
    title: "WEBSITE MANAGEMENT",
    items: [
      {
        name: "Contact Inquiries",
        path: "/admin/contacts",
        icon: MessageSquare,
      },
      {
        name: "Demo Requests",
        path: "/admin/demo-requests",
        icon: CalendarCheck,
      },
      {
        name: "Blogs",
        path: "/admin/blogs",
        icon: FileText,
      },
      {
        name: "Categories",
        path: "/admin/categories",
        icon: Tags,
      },
      {
        name: "Newsletter",
        path: "/admin/newsletter",
        icon: Mail,
      },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      {
        name: "My Profile",
        path: "/admin/profile",
        icon: UserCircle,
      },
      {
        name: "Settings",
        path: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

const AdminSidebar = ({
  isOpen = false,
  onClose = () => {},
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Actual logout and token invalidation will be connected with backend.
    localStorage.removeItem("trakko_admin_token");
    localStorage.removeItem("trakko_admin");

    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-[70]
          flex h-screen w-[270px] flex-col
          border-r border-[#E5EAF0] bg-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* Logo */}
        <div className="flex h-[76px] items-center justify-between border-b border-[#E5EAF0] px-6">

          <button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="text-3xl font-extrabold tracking-tight"
          >
            TRAK<span className="text-[#0CA6B7]">KO</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>

        </div>

        {/* Admin Label */}
        <div className="px-6 pt-6 pb-3">
          <div className="flex items-center gap-2 rounded-xl bg-[#E8F8F9] px-3 py-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0CA6B7] text-white">
              <Globe size={18} />
            </div>

            <div>
              <p className="text-sm font-bold text-[#111827]">
                TRAKKO Admin
              </p>

              <p className="text-xs text-[#536B89]">
                Management Panel
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">

          {menuGroups.map((group) => (
            <div key={group.title} className="mb-7">

              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-[#9AA9BA]">
                {group.title}
              </p>

              <div className="space-y-1">

                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? "bg-[#E8F8F9] text-[#0CA6B7]"
                            : "text-[#536B89] hover:bg-[#F7FAFC] hover:text-[#0CA6B7]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3">
                            <Icon size={19} />

                            {item.name}
                          </span>

                          {isActive && (
                            <ChevronRight size={16} />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}

              </div>
            </div>
          ))}

        </nav>

        {/* Logout */}
        <div className="border-t border-[#E5EAF0] p-4">

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>

          <p className="mt-3 text-center text-[11px] text-[#9AA9BA]">
            TRAKKO Admin Panel
          </p>

        </div>

      </aside>
    </>
  );
};

export default AdminSidebar;