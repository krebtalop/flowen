import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Set dark mode as default and permanent
    document.documentElement.setAttribute('data-theme', 'dark');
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
              <Zap className="icon" />
            </div>
            <span className="brand-name">AutoFlow</span>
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
