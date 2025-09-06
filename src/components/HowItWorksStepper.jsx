import React from 'react';
import { motion } from 'framer-motion';

const HowItWorksStepper = () => {
  const steps = [
    {
      title: "Complete your KYC",
      description: "Via PAN and Aadhaar, DMAT ACCOUNT VERIFICATION, BANK ACCOUNT VERIFICATION, Easy e-sign.",
    },
    {
      title: "Select Bond",
      description: "Our filters will help you find what you wish as per your requirements.",
    },
    {
      title: "Fill & Submit Application",
      description: "Make a hassle-free online payment and hit your financial investment target.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">OUR PROCESS</h2>
        <p className="text-xl text-gray-600 mb-12">Invest in max 7 minutes of time!</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-700 font-bold text-2xl mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 px-8 py-4 bg-indigo-600 text-white font-bold rounded-full text-lg hover:bg-indigo-700 transition duration-300"
        >
          START INVEST NOW
        </motion.button>
      </div>
    </section>
  );
};

export default HowItWorksStepper;
