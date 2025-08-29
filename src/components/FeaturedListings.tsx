import React from 'react';
import { motion } from 'framer-motion';

interface Listing {
  id: number;
  title: string;
  price: string;
  location: string;
  category: string;
  image: string;
  date: string;
  featured?: boolean;
  urgent?: boolean;
}

const FeaturedListings: React.FC = () => {
  const listings: Listing[] = [
    {
      id: 1,
      title: "Appartement 3 pièces avec terrasse",
      price: "289 000 €",
      location: "Paris 15e",
      category: "Immobilier",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Aujourd'hui, 09:45",
      featured: true
    },
    {
      id: 2,
      title: "Renault Clio IV 1.5 dCi 90ch",
      price: "9 990 €",
      location: "Lyon",
      category: "Véhicules",
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Hier, 18:20",
      urgent: true
    },
    {
      id: 3,
      title: "iPhone 13 Pro Max - 256Go - Comme neuf",
      price: "699 €",
      location: "Marseille",
      category: "Multimédia",
      image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 2 jours"
    },
    {
      id: 4,
      title: "Développeur Full-Stack React/Node.js",
      price: "45-55K€",
      location: "Télétravail",
      category: "Emploi",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 3 jours",
      featured: true
    },
    {
      id: 5,
      title: "Cours de guitare - Tous niveaux",
      price: "25 €/h",
      location: "Bordeaux",
      category: "Services",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 4 jours"
    },
    {
      id: 6,
      title: "Canapé d'angle convertible - Très bon état",
      price: "450 €",
      location: "Nantes",
      category: "Maison",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 5 jours",
      urgent: true
    },
    {
      id: 7,
      title: "VTT Scott Aspect 950 - Taille L",
      price: "549 €",
      location: "Grenoble",
      category: "Loisirs",
      image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 1 semaine"
    },
    {
      id: 8,
      title: "Robe de soirée - Taille 38 - Portée 1 fois",
      price: "89 €",
      location: "Lille",
      category: "Mode",
      image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      date: "Il y a 1 semaine"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Annonces à la une</h2>
              <p className="text-gray-600">Découvrez nos annonces les plus récentes</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-3">
              <motion.button 
                className="bg-white border border-gray-300 hover:border-red-500 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Plus récentes
              </motion.button>
              <motion.button 
                className="bg-white border border-gray-300 hover:border-red-500 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Prix croissant
              </motion.button>
              <motion.button 
                className="bg-white border border-gray-300 hover:border-red-500 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors hidden md:block"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Prix décroissant
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {listings.map((listing) => (
            <motion.div 
              key={listing.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={listing.image} 
                  alt={listing.title} 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                />
                {listing.featured && (
                  <div className="absolute top-3 left-3 bg-blue-500 text-white text-xs px-2 py-1 rounded-md font-medium">
                    Premium
                  </div>
                )}
                {listing.urgent && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-md font-medium">
                    Urgent
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white bg-opacity-90 text-gray-800 text-xs px-2 py-1 rounded-md font-medium">
                  {listing.date}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500">{listing.category}</span>
                  <span className="text-lg font-bold text-red-600">{listing.price}</span>
                </div>
                <h3 className="font-medium text-gray-900 mb-1 truncate">{listing.title}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{listing.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button 
            className="bg-red-600 hover:bg-red-700 text-white font-medium px-8 py-3 rounded-lg inline-flex items-center transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toutes les annonces
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedListings;
