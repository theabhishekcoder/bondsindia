import React from 'react';
import { motion } from 'framer-motion';

const UserReviews = () => {
  const reviews = [
    {
      name: "Abhishek Birla",
      quote: "In my experience, a company's essence is defined by its receptiveness to employee feedback and proactive approach to addressing concerns. While challenges abound, it's our resilience and adaptability that set us apart. Working in the finance sector can sometimes feel like navigating a battlefield, but within the confines of this organization, I've found a haven of structured support, where pressure is managed with ease.",
      rating: 5,
    },
    {
      name: "Rishabh",
      quote: "Being part of BondsIndia is akin to stepping out into a breath of fresh air each day. Despite the prevailing circumstances, this organization has exceeded my expectations in every aspect. Even in our remote work setup, where many face undue stress and micromanagement, BondsIndia stands out as a beacon of support and trust. Here, the culture shifts dramatically when surrounded by individuals who are passionate about their work, fostering an environment where excellence thrives.",
      rating: 5,
    },
    {
      name: "Client Name 3",
      quote: "BondsIndia has revolutionized my investment strategy. Their diverse offerings and transparent process made it incredibly easy to secure my financial future. Highly recommended!",
      rating: 4,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-lg shadow-lg p-6 text-left flex flex-col justify-between transform hover:scale-105 transition duration-300"
            >
              <p className="text-gray-700 italic mb-4">"{review.quote}"</p>
              <div>
                <p className="font-semibold text-indigo-700">{review.name}</p>
                <div className="flex items-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.929 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserReviews;
