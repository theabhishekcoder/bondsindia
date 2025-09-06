import React from 'react';

const ComparisonTable = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">Compare Investment Options</h2>
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-indigo-700 text-white">
                <th className="py-3 px-4 uppercase font-semibold text-sm text-left">Feature</th>
                <th className="py-3 px-4 uppercase font-semibold text-sm text-left">Bonds</th>
                <th className="py-3 px-4 uppercase font-semibold text-sm text-left">SIP</th>
                <th className="py-3 px-4 uppercase font-semibold text-sm text-left">Stocks</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b border-gray-200">
                <td className="py-3 px-4 font-medium">Risk Level</td>
                <td className="py-3 px-4">Low to Moderate (backed by issuer or government)</td>
                <td className="py-3 px-4">Moderate to High</td>
                <td className="py-3 px-4">High</td>
              </tr>
              <tr className="border-b border-gray-200 bg-gray-50">
                <td className="py-3 px-4 font-medium">Returns</td>
                <td className="py-3 px-4">Stable, Fixed Income (predictable returns)</td>
                <td className="py-3 px-4">Market-linked, Variable</td>
                <td className="py-3 px-4">Market-linked, High Potential</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-3 px-4 font-medium">Liquidity</td>
                <td className="py-3 px-4">Moderate to High (secondary market availability)</td>
                <td className="py-3 px-4">Moderate to High</td>
                <td className="py-3 px-4">High</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="py-3 px-4 font-medium">Investment Horizon</td>
                <td className="py-3 px-4">Medium to Long Term</td>
                <td className="py-3 px-4">Medium to Long Term</td>
                <td className="py-3 px-4">Long Term</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
