import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner: React.FC = () => {
  return (
    <section className="py-16 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative bg-gradient-to-r from-red-600 to-red-800 rounded-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-20">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path fill="#FFFFFF" d="M47.7,-57.2C59,-47.3,63.6,-29.7,64.4,-13C65.3,3.7,62.3,19.5,53.5,29.9C44.7,40.3,30.1,45.3,14.3,53.2C-1.5,61.1,-18.6,71.8,-31.9,68.8C-45.3,65.8,-55,49.1,-60.1,32.1C-65.3,15.1,-65.9,-2.1,-61.8,-18.4C-57.8,-34.7,-49,-50.1,-36.7,-59.7C-24.3,-69.3,-8.5,-73.1,6.9,-70.9C22.3,-68.8,36.3,-67,47.7,-57.2Z" transform="translate(100 100)" />
            </svg>
          </div>
          
          <div className="absolute bottom-0 left-0 w-1/4 h-full opacity-20">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path fill="#FFFFFF" d="M38.5,-44.3C52.9,-34.3,69.2,-24.1,71.5,-11.2C73.8,1.8,62,17.4,50.1,30.9C38.2,44.3,26.2,55.5,11.2,60.9C-3.8,66.2,-21.9,65.6,-35.8,57.6C-49.8,49.6,-59.6,34.1,-65.6,16.7C-71.5,-0.7,-73.7,-20.1,-66.1,-35.2C-58.5,-50.4,-42.1,-61.4,-26.6,-65.2C-11.1,-69,-1.4,-55.7,8.5,-47.7C18.4,-39.7,24.1,-54.3,38.5,-44.3Z" transform="translate(100 100)" />
            </svg>
          </div>
          
          <div className="grid md:grid-cols-5 items-center">
            <div className="md:col-span-3 p-8 md:p-12 lg:p-16 z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="bg-white bg-opacity-20 text-white px-4 py-1 rounded-full text-sm font-medium inline-block mb-4">
                  Offre spéciale
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Boostez votre visibilité dès maintenant !
                </h2>
                <p className="text-white text-opacity-90 mb-8 max-w-lg">
                  Profitez de notre offre exclusive: publiez votre première annonce en option Premium pendant 30 jours et obtenez jusqu'à 10x plus de visibilité.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.button 
                    className="bg-white text-red-600 px-8 py-3 rounded-lg font-medium hover:bg-red-50 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Découvrir l'offre
                  </motion.button>
                  <motion.button 
                    className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:bg-opacity-10 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    En savoir plus
                  </motion.button>
                </div>
              </motion.div>
            </div>
            
            <div className="hidden md:block md:col-span-2 z-10">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-full flex justify-center items-center p-8"
              >
                <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 max-w-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-md font-medium">Premium</span>
                      <p className="text-gray-500 text-sm mt-1">Aujourd'hui, 10:45</p>
                    </div>
                    <span className="text-xl font-bold text-red-600">1 250 €</span>
                  </div>
                  <h3 className="font-medium text-gray-900 mb-2">Studio meublé 25m² - Quartier République</h3>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Paris 11e</span>
                  </div>
                  <div className="h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" 
                      alt="Studio à louer" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-300 overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
                          alt="Avatar" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-sm text-gray-600 ml-2">Marie L.</span>
                    </div>
                    <button className="text-red-600 hover:text-red-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl shadow-2xl p-6 transform -rotate-3 absolute -bottom-5 -left-10 max-w-xs">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-md font-medium">Urgent</span>
                      <p className="text-gray-500 text-sm mt-1">Hier, 16:30</p>
                    </div>
                    <span className="text-xl font-bold text-red-600">14 990 €</span>
                  </div>
                  <h3 className="font-medium text-gray-900 mb-2">Peugeot 208 1.2 PureTech 100ch</h3>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Bordeaux</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
