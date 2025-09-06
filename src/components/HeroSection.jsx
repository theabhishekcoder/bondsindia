import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 md:py-32 flex items-center justify-center text-center overflow-hidden">

      <div className="container mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-lg md:text-xl mb-4"
        >

        </motion.p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-8">
          <motion.span
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {"Buy Bonds, Debentures & Other Fixed Income Assets".split("").map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </h1>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-full text-lg hover:bg-gray-100 transition duration-300"
        >
          START INVESTING NOW
        </motion.button>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="p-4 bg-white bg-opacity-20 rounded-lg text-gray-800"
          >
            <p className="text-3xl font-bold">100K+</p>
            <p className="text-sm">Happy Investors</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="p-4 bg-white bg-opacity-20 rounded-lg text-gray-800"
          >
            <p className="text-3xl font-bold">500B+</p>
            <p className="text-sm">Bonds Transacted</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="p-4 bg-white bg-opacity-20 rounded-lg text-gray-800"
          >
            <p className="text-3xl font-bold">A+</p>
            <p className="text-sm">Rating</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
