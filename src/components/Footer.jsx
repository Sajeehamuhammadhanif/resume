import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaTwitter, FaLinkedin, FaHeart, FaCode, FaShieldAlt, FaGlobe } from 'react-icons/fa';
import { gsap } from 'gsap';

const Footer = () => {
  useEffect(() => {
    // Footer animation
    gsap.from('.footer-item', {
      duration: 1,
      y: 30,
      stagger: 0.1,
      delay: 0.5,
      ease: "power3.out"
    });
  }, []);

  const currentYear = new Date().getFullYear();

  const glitchEffect = (e) => {
    gsap.to(e.currentTarget, {
      duration: 0.1,
      x: () => gsap.utils.random(-2, 2),
      y: () => gsap.utils.random(-1, 1),
      repeat: 2,
      yoyo: true
    });
  };

  return (
    <footer className="footer w-full mt-auto"> {/* Add mt-auto */}
      <div className="w-full bg-black/80 backdrop-blur-sm border-t border-green-400/20">
        <div className="container mx-auto px-4 py-8">
          {/* Main Footer */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="footer-item">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 border border-green-500 flex items-center justify-center">
                  <FaCode className="text-green-400 text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-green-400 font-mono">RESUME<span className="text-white">HACK</span></h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Build professional resumes with cutting-edge technology. 
                100% private, secure, and offline-first.
              </p>
              <div className="flex space-x-3">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-green-400 hover:border-green-400 transition-all"
                  onMouseEnter={glitchEffect}
                  title="GitHub"
                >
                  <FaGithub />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400 transition-all"
                  onMouseEnter={glitchEffect}
                  title="Twitter"
                >
                  <FaTwitter />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-all"
                  onMouseEnter={glitchEffect}
                  title="LinkedIn"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-item">
              <h4 className="text-lg font-bold text-white mb-4 font-mono border-b border-green-400/30 pb-2">QUICK LINKS</h4>
              <ul className="space-y-2">
                <li>
                  <Link 
                    to="/dashboard" 
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-2"
                    onMouseEnter={glitchEffect}
                  >
                    <span className="w-1 h-1 rounded-full bg-green-400"></span>
                    <span>Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/builder" 
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-2"
                    onMouseEnter={glitchEffect}
                  >
                    <span className="w-1 h-1 rounded-full bg-green-400"></span>
                    <span>Resume Builder</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/templates" 
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-2"
                    onMouseEnter={glitchEffect}
                  >
                    <span className="w-1 h-1 rounded-full bg-green-400"></span>
                    <span>Templates</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/examples" 
                    className="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-2"
                    onMouseEnter={glitchEffect}
                  >
                    <span className="w-1 h-1 rounded-full bg-green-400"></span>
                    <span>Examples</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Features */}
            <div className="footer-item">
              <h4 className="text-lg font-bold text-white mb-4 font-mono border-b border-green-400/30 pb-2">FEATURES</h4>
              <ul className="space-y-2">
                <li className="text-gray-400 flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>100% Offline</span>
                </li>
                <li className="text-gray-400 flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>No Data Collection</span>
                </li>
                <li className="text-gray-400 flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>PDF Export</span>
                </li>
                <li className="text-gray-400 flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>4+ Templates</span>
                </li>
                <li className="text-gray-400 flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>Auto Save</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-item">
              <h4 className="text-lg font-bold text-white mb-4 font-mono border-b border-green-400/30 pb-2">CONTACT</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <FaGlobe className="text-green-400 mt-1" />
                  <div>
                    <p className="text-gray-400 text-sm">Website</p>
                    <a 
                      href="https://resumehack.com" 
                      className="text-green-400 hover:text-green-300 transition-colors text-sm"
                      onMouseEnter={glitchEffect}
                    >
                      resumehack.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <FaCode className="text-green-400 mt-1" />
                  <div>
                    <p className="text-gray-400 text-sm">Open Source</p>
                    <a 
                      href="https://github.com/resumehack" 
                      className="text-green-400 hover:text-green-300 transition-colors text-sm"
                      onMouseEnter={glitchEffect}
                    >
                      GitHub Repository
                    </a>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-gray-900/50 rounded border border-green-400/20">
                  <p className="text-gray-400 text-xs">
                    This project is open source and community driven. 
                    Feel free to contribute!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-green-400/20 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-400 text-sm flex items-center">
                  <FaHeart className="text-red-400 mr-2 animate-pulse" />
                  Made with passion by sajeeha muhammad hanif
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <Link 
                  to="/privacy" 
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors"
                  onMouseEnter={glitchEffect}
                >
                  Privacy Policy
                </Link>
                <Link 
                  to="/terms" 
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors"
                  onMouseEnter={glitchEffect}
                >
                  Terms of Service
                </Link>
                <Link 
                  to="/faq" 
                  className="text-gray-400 hover:text-green-400 text-sm transition-colors"
                  onMouseEnter={glitchEffect}
                >
                  FAQ
                </Link>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-xs font-mono">
                © {currentYear} ResumeHack. All rights reserved. | 
                <span className="text-green-400 ml-1">Version 1.0.0</span>
              </p>
              <p className="text-gray-600 text-xs mt-1">
                No cookies. No tracking. No servers. Just pure client-side magic.
              </p>
            </div>

            {/* System Status */}
            <div className="mt-6 flex justify-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-green-900/20 border border-green-400/30">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-green-400 text-xs font-mono">SYSTEM: ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;