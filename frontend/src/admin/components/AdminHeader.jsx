import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserCircle,
  LogOut,
  Settings,
} from "lucide-react";

const pageTitles = {
  "/admin/dashboard": "Dashboard",
  "/admin/employees": "Employees",
  "/admin/contacts": "Contact Inquiries",
  "/admin/demo-requests": "Demo Requests",
  "/admin/blogs": "Blogs",
  "/admin/blogs/create": "Create Blog",
  "/admin/categories": "Categories",
  "/admin/newsletter": "Newsletter Subscribers",
  "/admin/profile": "My Profile",
  "/admin/settings": "Settings",
};

const AdminHeader = ({ onMenuClick }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const currentTitle =
    pageTitles[location.pathname] || "Admin Panel";

  const handleLogout = () => {
    localStorage.removeItem("trakko_admin_token");
    localStorage.removeItem("trakko_admin");

    navigate("/admin/login");
  };

  const adminName =
    localStorage.getItem("trakko_admin_name") || "Administrator";

  return (
    <header className="sticky top-0 z-40 flex h-[76px] items-center justify-between gap-4 border-b border-[#E5EAF0] bg-white px-4 sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-4">

        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#536B89] hover:bg-[#F7FAFC] lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#111827]">
            {currentTitle}
          </h1>

          <p className="hidden sm:block text-xs text-[#8A9AAF] mt-1">
            Welcome to TRAKKO management panel
          </p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden md:flex relative w-48 lg:w-64">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA9BA]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search..."
            className="w-full rounded-xl border border-[#E5EAF0] bg-[#F7FAFC] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#0CA6B7]"
          />

        </div>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => navigate("/admin/contacts")}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF0] text-[#536B89] hover:bg-[#F7FAFC]"
          aria-label="Notifications"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#0CA6B7] ring-2 ring-white" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-[#F7FAFC]"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F8F9] text-[#0CA6B7]">
              <UserCircle size={22} />
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-[#111827]">
                {adminName}
              </p>

              <p className="text-[10px] text-[#8A9AAF]">
                Admin
              </p>
            </div>

            <ChevronDown
              size={16}
              className="hidden sm:block text-[#8A9AAF]"
            />

          </button>

          {profileOpen && (
            <div className="absolute right-0 top-14 w-52 rounded-xl border border-[#E5EAF0] bg-white p-2 shadow-xl">

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/admin/profile");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#536B89] hover:bg-[#F7FAFC]"
              >
                <UserCircle size={17} />
                My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/admin/settings");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#536B89] hover:bg-[#F7FAFC]"
              >
                <Settings size={17} />
                Settings
              </button>

              <div className="my-1 border-t border-[#E5EAF0]" />

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
};

export default AdminHeader;