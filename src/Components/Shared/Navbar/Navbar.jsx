
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Listed Books", path: "/books" },
    { name: "Pages to Read", path: "/pages-to-read" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .navbar-root * { font-family: 'Plus Jakarta Sans', sans-serif; }
        .nav-link { position: relative; transition: color 0.2s; }
        .nav-link::after {
          content: ''; position: absolute; bottom: -4px; left: 50%;
          transform: translateX(-50%) scaleX(0); width: 80%; height: 2px;
          background: #22c55e; border-radius: 9999px;
          transition: transform 0.25s cubic-bezier(.4,0,.2,1);
        }
        .nav-link:hover::after { transform: translateX(-50%) scaleX(1); }
        .nav-link:hover { color: #16a34a; }
        .btn-signin:hover { background: #16a34a; box-shadow: 0 4px 18px rgba(34,197,94,0.35); transform: translateY(-1px); }
        .btn-signup:hover { background: #86efac; box-shadow: 0 4px 18px rgba(134,239,172,0.35); transform: translateY(-1px); }
        .active-pill { animation: pill-pop 0.25s cubic-bezier(.4,0,.2,1); }
        @keyframes pill-pop { 0% { transform: scale(0.92); } 60% { transform: scale(1.04); } 100% { transform: scale(1); } }
        .mobile-menu { animation: slideDown 0.22s cubic-bezier(.4,0,.2,1); }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <nav className="navbar-root w-full bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 select-none">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-green-300" />
              </div>
              <span className="text-[17px] font-extrabold tracking-tight text-gray-900">
                Book Vibe
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "active-pill px-4 py-1.5 rounded-md border border-green-500 text-green-600 text-sm font-semibold bg-white"
                      : "nav-link px-4 py-1.5 text-gray-600 text-sm font-medium"
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-2.5">
              <Link to="/signin" className="btn-signin px-5 py-2 rounded-lg bg-green-500 text-white text-sm font-semibold">
                Sign In
              </Link>
              <Link to="/signup" className="btn-signup px-5 py-2 rounded-lg bg-green-200 text-green-800 text-sm font-semibold">
                Sign Up
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen 
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-2 shadow-lg">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-300 ${
                    isActive
                      ? "border border-green-500 text-green-600 bg-green-50 font-bold"
                      : "text-gray-600 hover:bg-gray-50 font-medium"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex gap-2 mt-2 pt-2 border-t border-gray-50">
              <Link to="/signin" onClick={() => setMenuOpen(false)} className="flex-1 text-center py-2.5 rounded-lg bg-green-500 text-white text-sm font-semibold">
                Sign In
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)} className="flex-1 text-center py-2.5 rounded-lg bg-green-100 text-green-800 text-sm font-semibold">
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;