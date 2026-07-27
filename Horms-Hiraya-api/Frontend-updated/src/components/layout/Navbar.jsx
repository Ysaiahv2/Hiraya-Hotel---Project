import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [navigate]);

  return (
    <header className="sticky top-0 z-40 bg-burgundy shadow-md">
      <div className="container-hiraya flex items-center justify-between py-4">
        <Link to="/" className="font-logo text-nude text-2xl tracking-wide leading-none">
          HIRAYA
          <span className="block text-[10px] tracking-[0.4em] font-body font-normal text-nude/70 mt-1">
            HOTEL
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `font-display text-lg tracking-wide transition-colors ${
                  isActive ? "text-rose" : "text-nude/90 hover:text-rose"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link to="/rooms" className="btn-secondary !border-nude !text-nude hover:!bg-nude hover:!text-burgundy text-xs px-6 py-2.5">
            Book Now
          </Link>

          <div className="relative">
            <button
              onClick={() => setUserMenu((v) => !v)}
              className="flex items-center gap-2 text-nude font-body text-sm"
            >
              <User size={18} />
              {isAuthenticated ? user?.first_name || "Account" : "Login"}
            </button>
            <AnimatePresence>
              {userMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 mt-3 w-52 bg-cream rounded-xl2 shadow-soft border border-burgundy/10 py-2 overflow-hidden"
                  onMouseLeave={() => setUserMenu(false)}
                >
                  {isAuthenticated ? (
                    <>
                      <Link
                        to={isAdmin ? "/admin" : "/dashboard"}
                        className="flex items-center gap-2 px-5 py-3 text-sm font-body text-burgundy hover:bg-rose/20"
                      >
                        <LayoutDashboard size={16} /> {isAdmin ? "Admin Dashboard" : "My Dashboard"}
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          navigate("/");
                        }}
                        className="w-full flex items-center gap-2 px-5 py-3 text-sm font-body text-burgundy hover:bg-rose/20"
                      >
                        <LogOut size={16} /> Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="block px-5 py-3 text-sm font-body text-burgundy hover:bg-rose/20">
                        Login
                      </Link>
                      <Link to="/register" className="block px-5 py-3 text-sm font-body text-burgundy hover:bg-rose/20">
                        Sign Up
                      </Link>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button className="lg:hidden text-nude" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-burgundy-dark bg-[#33142B] border-t border-nude/10"
          >
            <div className="container-hiraya py-6 flex flex-col gap-5">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === "/"} className="font-display text-xl text-nude">
                  {l.label}
                </NavLink>
              ))}
              <div className="divider-gold" />
              {isAuthenticated ? (
                <>
                  <Link to={isAdmin ? "/admin" : "/dashboard"} className="font-body text-nude/90">
                    {isAdmin ? "Admin Dashboard" : "My Dashboard"}
                  </Link>
                  <button onClick={logout} className="text-left font-body text-nude/90">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="font-body text-nude/90">Login</Link>
                  <Link to="/register" className="font-body text-nude/90">Sign Up</Link>
                </>
              )}
              <Link to="/rooms" className="btn-primary w-fit">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
