import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center" 
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="text-2xl font-bold text-red-600">Annonces</span>
            <span className="text-2xl font-bold text-gray-800">.fr</span>
          </motion.div>

          {/* Menu pour Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Accueil', 'Catégories', 'Nouveautés', 'Promotions', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={`text-base font-medium ${scrolled ? 'text-gray-800' : 'text-gray-800'} hover:text-red-600 transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="bg-red-600 text-white px-6 py-2 rounded-full font-medium hover:bg-red-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Déposer une annonce
            </motion.button>
          </nav>

          {/* Menu Burger pour Mobile */}
          <div className="md:hidden">
            <button 
              className="text-gray-800 p-2" 
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {menuOpen && (
          <motion.div 
            className="md:hidden mt-4 bg-white rounded-lg shadow-xl p-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col space-y-3">
              {['Accueil', 'Catégories', 'Nouveautés', 'Promotions', 'Contact'].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-800 hover:text-red-600 py-2 px-4 rounded-md hover:bg-red-50 transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="bg-red-600 text-white px-6 py-2 rounded-full font-medium hover:bg-red-700 transition-colors mt-2">
                Déposer une annonce
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
