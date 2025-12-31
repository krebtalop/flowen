import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const navItems = [
    { name: 'Ana Sayfa', href: '#home' },
    { name: 'Hakkımızda', href: '#about' },
    { name: 'Ürünler', href: '#products' },
    { name: 'Avantajlar', href: '#benefits' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
    >
      <div className="navbar-container">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="navbar-brand"
          >
            <div className="icon-wrapper">
              <svg 
                className="icon" 
                width="32" 
                height="32" 
                viewBox="0 0 32 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                <path 
                  d="M4 16C4 8 8 4 16 4C24 4 28 8 28 16C28 24 24 28 16 28C8 28 4 24 4 16Z" 
                  fill="url(#flowGradient)" 
                  opacity="0.1"
                />
                <path 
                  d="M8 12L12 8L16 12L20 8L24 12" 
                  stroke="url(#flowGradient)" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M8 20L12 16L16 20L20 16L24 20" 
                  stroke="url(#flowGradient)" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <circle 
                  cx="16" 
                  cy="16" 
                  r="2" 
                  fill="url(#flowGradient)"
                />
              </svg>
            </div>
            <span className="brand-name">Flowen</span>
          </motion.div>

          {/* Navigation */}
          <ul className="navbar-nav">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="navbar-link"
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary"
              >
                Hemen Başla
              </motion.button>
            </li>
          </ul>
      </div>
    </motion.nav>
  );
};

export default Navigation;
