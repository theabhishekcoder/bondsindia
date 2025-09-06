import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">BondsIndia</h3>
          <p className="text-gray-400 text-sm">BondsIndia is a brand name of Launchpad Fintech Private Limited, an e-business platform for Fixed Income securities that uses technology as a means to provide quality & real-time financial solutions to users.</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Products</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">IPO</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">GSEC Strips</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">54EC Bonds</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Resources</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Blog</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">FD Calculator</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Reports</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">FAQs</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Contact us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Classifications</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Public Sector Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Corporate Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Tax Free Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Government Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Zero Coupons Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Convertible Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Sovereign Gold Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Perpetual Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Green Bonds</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Covered Bonds</a></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12 border-t border-gray-700 pt-8 text-center">
        <p className="text-gray-400 text-sm mb-4">SEBI Registration No. : INZ000296636 | BSE Member ID:6746 | NSE Member ID: 90329</p>
        <p className="text-gray-400 text-sm mb-4">All rights are reserved by Launchpad Fintech Private Limited having its brand name BondsIndia, its associates and group Companies.</p>
        <p className="text-gray-400 text-xs mb-6">Disclaimer on Conflict of Interest – We, Launchpad Fintech Private Limited (Hereinafter referred to as “LFPL”) having brand name Bondsindia hereby disclose/display potential conflict of interest with Infixin Technologies Private Limited, subsidiary Company of LFPL and Asvanta Advisors Private Limited, associate company of LFPL. Our subsidiary Company, associate/ group Company or affiliates may engage in purchase, sale, display or deal in the securities listed on the Platform www.bondsindia.com. User(s) acknowledge and accept that LFPL and/or its subsidiary/ associate/ group companies or affiliates may have potential commercial interests in the securities listed on the platform www.bondsindia.com. User(s) are advised to read and understand details mentioned in the order receipt shared with the user(s) to know the details of the counter party, Quantity, Amount and other details before buying/selling securities on the platform www.bondsindia.com.</p>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">Facebook</a>
        </div>
        <p className="text-gray-400 text-sm">&copy; {currentYear} BondsIndia. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
