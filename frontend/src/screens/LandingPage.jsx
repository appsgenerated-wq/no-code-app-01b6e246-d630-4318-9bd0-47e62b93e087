import React from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center text-center px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          Welcome to <span className="text-blue-600">FoodApp</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-xl mx-auto">
          Discover and manage the best restaurants and their menus, all powered by a seamless Manifest backend.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            onClick={() => onLogin('owner@example.com', 'password')}
            className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Login as Owner
          </button>
          <button 
            onClick={() => onLogin('customer@example.com', 'password')}
            className="w-full sm:w-auto bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-300 transition duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Login as Customer
          </button>
        </div>
         <div className="mt-6">
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-blue-600 transition"
          >
            Access Admin Panel &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
