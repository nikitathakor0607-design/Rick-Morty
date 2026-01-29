import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          Rick<span>&</span>Morty
        </div>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Desktop Links */}
        <div className="nav-links desktop">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/episodes">Episodes</NavLink>
          <NavLink to="/alive-dead">Alive / Dead</NavLink>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-links mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/characters" onClick={() => setMenuOpen(false)}>
              Characters
            </NavLink>
            <NavLink to="/episodes" onClick={() => setMenuOpen(false)}>
              Episodes
            </NavLink>
            <NavLink to="/alive-dead" onClick={() => setMenuOpen(false)}>
              Alive / Dead
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
