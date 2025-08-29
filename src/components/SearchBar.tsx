import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchBar: React.FC = () => {
  const [category, setCategory] = useState('Toutes catégories');
  const [location, setLocation] = useState('');
  
  const categories = [
    'Toutes catégories',
    'Véhicules',
    'Immobilier',
    'Emploi',
    'Mode',
    'Multimédia',
    'Services',
    'Loisirs',
    'Maison'
  ];

  return (
    <motion.div 
      className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-xl p-3 md:p-6"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
    >
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 md:flex-[2]">
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
              <svg className="w-5 h-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="search" 
              className="block w-full p-4 ps-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50 focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="Que recherchez-vous ?" 
              required
            />
          </div>
        </div>
        
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
              <svg className="w-5 h-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <select 
              className="block w-full p-4 ps-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50 focus:ring-red-500 focus:border-red-500 outline-none cursor-pointer appearance-none"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="flex-1">
          <div className="relative">
            <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
              <svg className="w-5 h-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              className="block w-full p-4 ps-12 text-gray-900 border border-gray-200 rounded-lg bg-gray-50 focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="Où ? (ville, code postal)" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>
        
        <motion.button 
          className="bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-base px-8 py-4 transition-colors"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Rechercher
        </motion.button>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-sm text-gray-500 mr-2">Suggestions :</span>
        {['Appartement', 'Voiture d\'occasion', 'iPhone', 'Baby-sitting', 'Meuble ancien'].map((tag, index) => (
          <motion.span 
            key={index} 
            className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default SearchBar;
