import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Solutions", path: "/solutions" },
  { name: "Industries", path: "/industries" },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? "text-[#0CA6B7]"
        : "text-[#536B89] hover:text-[#0CA6B7]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E5EAF0]">

      <div className="container-custom">
        <div className="h-[76px] flex items-center justify-between gap-5">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center shrink-0"
          >
            <span className="text-3xl font-extrabold tracking-tight text-[#111827]">
              TRAK<span className="text-[#0CA6B7]">KO</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={navLinkClass}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden xl:flex items-center gap-5 shrink-0">

            <a
              href="https://app.trakko.si/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#111827] hover:text-[#0CA6B7] transition-colors"
            >
              Login
            </a>

            <Link
              to="/book-a-demo"
              className="primary-btn inline-flex items-center gap-2"
            >
              Book a Demo
              <ArrowUpRight size={17} />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden flex items-center justify-center w-11 h-11 rounded-xl border border-[#E5EAF0] text-[#111827] hover:bg-[#F7FAFC] transition"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-white border-b border-[#E5EAF0] shadow-xl">

          <div className="container-custom py-5">

            <nav className="flex flex-col">

              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `py-3 border-b border-[#E5EAF0] text-base font-semibold transition-colors ${
                      isActive
                        ? "text-[#0CA6B7]"
                        : "text-[#536B89] hover:text-[#0CA6B7]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

            </nav>

            {/* Mobile Buttons */}
            <div className="flex flex-col gap-3 mt-6">

              <a
                href="https://app.trakko.si/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="w-full text-center py-3 rounded-xl border border-[#E5EAF0] text-[#111827] font-semibold hover:border-[#0CA6B7] transition"
              >
                Login
              </a>

              <Link
                to="/book-a-demo"
                onClick={closeMobileMenu}
                className="primary-btn w-full justify-center inline-flex items-center gap-2"
              >
                Book a Demo
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;