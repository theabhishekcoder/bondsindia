import React from 'react';
import FAQItem from './FAQItem';

const FAQSection = () => {
  const faqs = [
    {
      question: "What are Bonds?",
      answer: "A bond is a type of security where the entity issuing it is indebted to the holder and has an obligation, based on the agreed-upon terms, to deliver regular payments to the lender."
    },
    {
      question: "Why is there a secondary market for bonds?",
      answer: "In the secondary market, the investor can experience liquidity and flexibility to buy or sell bonds before their maturity period while also facilitating price discovery and enhancing market efficiency."
    },
    {
      question: "What are the documents needed to buy bonds online?",
      answer: "In order to buy Bonds online, you need to have identification proof like (a passport or driver\'s license) and address proof like (Electricity Bill or Bank statement)."
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">Frequently Asked Questions</h2>
        <p className="text-xl text-gray-600 mb-8">Got more questions? Book 5 Minutes Discussion with our Financial Expert</p>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
        <div className="mt-12 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-full text-lg hover:bg-indigo-700 transition duration-300">SCHEDULE A DISCUSSION</button>
          <button className="px-8 py-4 border-2 border-indigo-600 text-indigo-700 font-bold rounded-full text-lg hover:bg-indigo-50 transition duration-300">CALL US</button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
