import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Solutions", path: "/solutions", dropdown: true },
  { name: "Industries", path: "/industries" },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact", path: "/contact" },
];

const solutions = [
  { name: "HR Management", path: "/solutions" },
  { name: "Employee Management", path: "/features" },
  { name: "Attendance Management", path: "/features" },
  { name: "Payroll Management", path: "/features" },
  { name: "Field Workforce Management", path: "/solutions" },
];

const LOGIN_URL = "https://app.trakko.si/";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const close = () => {
    setOpen(false);
    setSolutionsOpen(false);
  };

  const desktopClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-[#0CA6B7]" : "text-[#536B89] hover:text-[#0CA6B7]"
    }`;

  const mobileClass = ({ isActive }) =>
    `px-3 py-2.5 rounded-lg text-sm font-medium ${
      isActive
        ? "bg-[#EAF8F9] text-[#0CA6B7]"
        : "text-[#536B89] hover:bg-[#F7FAFC]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-[#E5EAF0]">
      <nav className="w-full max-w-[1300px] mx-auto px-3 sm:px-4 lg:px-3">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" onClick={close} className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded-lg bg-[#0CA6B7] flex items-center justify-center text-white text-lg font-bold">
              T
            </span>
            <span className="leading-none">
              <span className="block text-lg font-bold tracking-wide text-[#111827]">
                TRAKKO
              </span>
              <span className="block text-[10px] text-[#536B89] mt-0.5">
                Workforce Management
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((item) =>
              item.dropdown ? (
                <div key={item.name} className="relative group">
                  <NavLink
                    to={item.path}
                    className={(s) =>
                      `${desktopClass(s)} flex items-center gap-1 py-5`
                    }
                  >
                    {item.name}
                    <ChevronDown
                      size={14}
                      className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    />
                  </NavLink>

                  <div className="absolute top-full left-0 w-56 bg-white rounded-lg border border-[#E5EAF0] shadow-lg p-1.5 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-150">
                    {solutions.map((s) => (
                      <Link
                        key={s.name}
                        to={s.path}
                        className="block px-3 py-2 rounded-md text-sm text-[#536B89] hover:bg-[#F0FAFB] hover:text-[#0CA6B7] transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink key={item.name} to={item.path} className={desktopClass}>
                  {item.name}
                </NavLink>
              )
            )}
          </div>

          {/* Desktop buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-sm font-semibold text-[#111827] hover:text-[#0CA6B7] transition-colors"
            >
              Login
            </a>
            <Link
              to="/book-a-demo"
              className="px-4 py-2 rounded-lg bg-[#0CA6B7] hover:bg-[#098D9B] text-white text-sm font-semibold transition-colors"
            >
              Book a Demo
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-[#E5EAF0] text-[#111827] hover:bg-[#F7FAFC]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-[#E5EAF0] py-3">
            <div className="flex flex-col gap-0.5">
              {links.map((item) =>
                item.dropdown ? (
                  <div key={item.name}>
                    <button
                      type="button"
                      onClick={() => setSolutionsOpen(!solutionsOpen)}
                      aria-expanded={solutionsOpen}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#536B89] hover:bg-[#F7FAFC]"
                    >
                      {item.name}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          solutionsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {solutionsOpen && (
                      <div className="ml-3 pl-2 border-l border-[#0CA6B7]/30 flex flex-col">
                        {solutions.map((s) => (
                          <Link
                            key={s.name}
                            to={s.path}
                            onClick={close}
                            className="px-3 py-2 text-sm text-[#536B89] hover:text-[#0CA6B7]"
                          >
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={close}
                    className={mobileClass}
                  >
                    {item.name}
                  </NavLink>
                )
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-[#E5EAF0]">
              <a
                href={LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center py-2.5 rounded-lg border border-[#E5EAF0] text-sm font-semibold text-[#111827] hover:border-[#0CA6B7] hover:text-[#0CA6B7] transition-colors"
              >
                Login
              </a>
              <Link
                to="/book-a-demo"
                onClick={close}
                className="flex items-center justify-center py-2.5 rounded-lg bg-[#0CA6B7] hover:bg-[#098D9B] text-white text-sm font-semibold transition-colors"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;