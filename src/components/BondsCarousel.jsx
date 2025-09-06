import React from 'react';
import { motion } from 'framer-motion';

const BondsCarousel = () => {
  const bondCategories = [
    {
      type: "Latest Arrivals",
      description: "Explore the newest bond offerings with competitive rates.",
    },
    {
      type: "Tax Free",
      description: "Invest in bonds that offer tax-exempt returns.",
    },
    {
      type: "Corporate",
      description: "Discover bonds issued by leading corporations.",
    },
    {
      type: "Government",
      description: "Secure your investment with government-backed bonds.",
    },
    {
      type: "PSU",
      description: "Public Sector Undertaking bonds for stable returns.",
    },
    {
      type: "Zero Coupons",
      description: "Bonds that pay no interest, but are sold at a discount.",
    },
    {
      type: "Sovereign Gold",
      description: "Invest in gold without holding physical gold.",
    },
    {
      type: "Perpetual",
      description: "Bonds with no maturity date, providing continuous income.",
    },
    {
      type: "Convertible",
      description: "Bonds that can be converted into a specified number of common stock shares.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">SEE OUR BEST LIST</h2>
        <p className="text-xl text-gray-600 mb-12">We have curated investments based on categories</p>
        <div className="relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar">
            {bondCategories.map((bond, index) => (
              <div key={index} className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 snap-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col justify-between transform hover:scale-105 transition duration-300"
                >
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">{bond.type}</h3>
                  <p className="text-gray-600 mb-4">{bond.description}</p>
                  <button className="mt-auto px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition duration-300">KNOW MORE</button>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BondsCarousel;
