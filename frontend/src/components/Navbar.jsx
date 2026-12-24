import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Building2,
  LayoutDashboard,
  FilePlus2,
  ListChecks,
  Menu,
  X,
} from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/dashboard" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Building2 size={20} />
          </span>
          <span>
            CampusCare
            <span className="brand-subtitle">
              Facility Complaint Management
            </span>
          </span>
        </NavLink>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            <LayoutDashboard size={17} />
            Dashboard
          </NavLink>
          <NavLink
            to="/submit"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            <FilePlus2 size={17} />
            Submit Complaint
          </NavLink>
          <NavLink
            to="/complaints"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            <ListChecks size={17} />
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
