import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Calculator = () => {
  const [years, setYears] = useState(5);
  const [amount, setAmount] = useState(10000);

  const annualInterestRate = 0.07;

  const calculateReturns = () => {
    let investedAmountAtYear = 0;
    let returnAmountAtYear = 0;
    const labels = [];
    const investedData = [];
    const returnData = [];

    for (let i = 0; i <= years; i++) {
      labels.push(`Year ${i}`);
      investedAmountAtYear = amount;
      returnAmountAtYear = investedAmountAtYear * Math.pow((1 + annualInterestRate), i);
      investedData.push(investedAmountAtYear);
      returnData.push(returnAmountAtYear);
    }

    return {
      investedAmount: amount.toFixed(2),
      returnAmount: returnAmountAtYear.toFixed(2),
      chartData: {
        labels,
        datasets: [
          {
            label: 'Invested Amount',
            data: investedData,
            borderColor: 'rgb(79, 70, 229)',
            backgroundColor: 'rgba(79, 70, 229, 0.5)',
            tension: 0.1
          },
          {
            label: 'Return Amount',
            data: returnData,
            borderColor: 'rgb(34, 197, 94)',
            backgroundColor: 'rgba(34, 197, 94, 0.5)',
            tension: 0.1
          },
        ],
      },
    };
  };

  const { investedAmount, returnAmount, chartData } = calculateReturns();

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Investment Growth Over Time',
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">Investment Calculator</h2>
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <div className="mb-8">
            <label htmlFor="years-slider" className="block text-lg font-semibold text-gray-700 mb-2">Duration: {years} Years</label>
            <input
              type="range"
              id="years-slider"
              min="1"
              max="30"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="mb-8">
            <label htmlFor="amount-slider" className="block text-lg font-semibold text-gray-700 mb-2">Your Investment: ₹{amount.toLocaleString()}</label>
            <input
              type="range"
              id="amount-slider"
              min="1000"
              max="100000"
              step="1000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-700 mb-2">Return Rate (%): {(annualInterestRate * 100).toFixed(0)}%</label>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 p-6 bg-indigo-50 rounded-lg"
          >
            <h3 className="text-xl font-semibold text-indigo-800 mb-4">Your Investment Summary</h3>
            <div className="flex justify-between items-center text-lg mb-2">
              <p className="text-gray-700">After {years} Years, You will receive:</p>
              <p className="font-bold text-indigo-700">₹{returnAmount}</p>
            </div>
            <div className="flex justify-between items-center text-lg">
              <p className="text-gray-700">And interest of:</p>
              <p className="font-bold text-green-600">₹{(returnAmount - investedAmount).toFixed(2)}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 p-6 bg-white rounded-lg shadow-md"
          >
            <Line options={options} data={chartData} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
