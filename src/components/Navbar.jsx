import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { 
  FaMoon, FaSun, FaHome, FaUser, FaSignOutAlt, 
  FaFileAlt, FaBars, FaTimes 
} from 'react-icons/fa';
import { gsap } from 'gsap';

const Navbar = ({ user, isDarkMode, toggleTheme }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItemsRef = useRef([]);

  useEffect(() => {
    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      if (navItemsRef.current.length > 0) {
        gsap.from(navItemsRef.current, {
          duration: 0.8,
          y: -20,
          opacity: 0,
          stagger: 0.1,
          ease: "back.out(1.7)"
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const glitchEffect = (e) => {
    if (e.target) {
      gsap.to(e.target, {
        duration: 0.1,
        x: () => gsap.utils.random(-3, 3),
        y: () => gsap.utils.random(-3, 3),
        repeat: 3,
        yoyo: true,
        onComplete: () => {
          gsap.set(e.target, { x: 0, y: 0 });
        }
      });
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const NavLink = ({ to, children, icon: Icon, onClick, className = '' }) => (
    <Link 
      to={to} 
      className={`nav-item flex items-center space-x-2 ${className}`}
      onMouseEnter={glitchEffect}
      onClick={onClick}
    >
      {Icon && <Icon />}
      <span>{children}</span>
    </Link>
  );

  return (
    <nav className="navbar-hack fixed top-0 w-full z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2"
            onMouseEnter={glitchEffect}
          >
            <FaFileAlt className="text-2xl text-matrix pulse" />
            <span className="cyber-text text-xl font-bold text-matrix">
              RESUME<span className="text-hack">HACK</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/" icon={FaHome}>
              Home
            </NavLink>

            {user ? (
              <>
                <NavLink to="/dashboard" icon={FaUser}>
                  Dashboard
                </NavLink>
                <Link 
                  to="/builder" 
                  className="px-4 py-2 bg-green-500/20 text-green-400 border border-green-500 
                           rounded hover:bg-green-500/30 font-mono transition-all"
                  onMouseEnter={glitchEffect}
                >
                  + BUILD RESUME
                </Link>
                <button
                  onClick={handleLogout}
                  className="nav-item flex items-center space-x-2 text-red-400 hover:text-red-300"
                  onMouseEnter={glitchEffect}
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 bg-green-500/20 text-green-400 border border-green-500 
                           rounded hover:bg-green-500/30 font-mono transition-all"
                  onMouseEnter={glitchEffect}
                >
                  LOGIN
                </Link>
                <Link 
                  to="/signup" 
                  className="px-4 py-2 bg-green-500 text-white border border-green-500 
                           rounded hover:bg-green-600 font-mono transition-all"
                  onMouseEnter={glitchEffect}
                >
                  SIGN UP
                </Link>
              </>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-green-900/30 text-yellow-300 hover:bg-green-900/50 transition-all"
              onMouseEnter={glitchEffect}
            >
              {isDarkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn md:hidden"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" icon={FaHome} onClick={toggleMobileMenu}>
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" icon={FaUser} onClick={toggleMobileMenu}>
                Dashboard
              </NavLink>
              <NavLink to="/builder" onClick={toggleMobileMenu}>
                + Build Resume
              </NavLink>
              <button
                onClick={() => {
                  handleLogout();
                  toggleMobileMenu();
                }}
                className="mobile-nav-link flex items-center space-x-2 text-red-400"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={toggleMobileMenu}>
                Login
              </NavLink>
              <NavLink to="/signup" onClick={toggleMobileMenu}>
                Sign Up
              </NavLink>
            </>
          )}

          {/* Theme Toggle in Mobile */}
          <button
            onClick={toggleTheme}
            className="mobile-nav-link flex items-center justify-center space-x-2"
          >
            {isDarkMode ? (
              <>
                <FaSun />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <FaMoon />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;