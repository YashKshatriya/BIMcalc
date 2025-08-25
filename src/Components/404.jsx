import React, { useState, useEffect } from 'react';
import { Activity, Home, Search, Calculator, ArrowLeft, Menu, X, MapPin, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const Error404Page = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const popularPages = [
    { name: 'BMI Calculator', icon: Calculator, path: '/', description: 'Calculate your Body Mass Index' },
    { name: 'About Us', icon: Activity, path: '/about', description: 'Learn more about FitIndex' },
    { name: 'History', icon: RefreshCw, path: '/history', description: 'View your BMI history' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would redirect to search results
    alert(`Searching for: ${searchTerm}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-gray-800">FitIndex</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">About</Link>
              <Link to="/history" className="text-blue-600 font-semibold">History</Link>
              <Link to="/register" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
                Sign Up
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <Link to="/home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4 py-2 block">Home</Link>
                <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4 py-2 block">About</Link>
                <Link to="/history" className="text-blue-600 font-semibold px-4 py-2 block">History</Link>
                <Link to="/register" className="mx-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 block text-center">
                  Sign Up
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* 404 Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            {/* Animated 404 */}
            <div className="opacity-0 mb-8" style={{animation: 'bounceIn 1s ease-out forwards'}}>
              <div className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-none">
                404
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 opacity-0" style={{animation: 'fadeIn 1s ease-out 0.3s both'}}>
              Oops! Page Not Found
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto opacity-0" style={{animation: 'fadeIn 1s ease-out 0.5s both'}}>
              It looks like the page you're looking for has gone on a health journey of its own. 
              Don't worry, we'll help you get back on track!
            </p>

            {/* Animated Illustration */}
            <div className="mb-12 opacity-0" style={{animation: 'slideUp 1s ease-out 0.7s both'}}>
              <div className="relative mx-auto w-64 h-64 mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-10 animate-pulse"></div>
                <div className="absolute inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute inset-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="w-24 h-24 text-blue-600 animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 opacity-0" style={{animation: 'slideUp 1s ease-out 0.9s both'}}>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Let's Get You Back on Track</h2>
            <p className="text-gray-600">Here are some quick actions to help you find what you're looking for</p>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Link to="/home" className="flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
              <Home className="w-6 h-6" />
              <span className="font-semibold">Go to Homepage</span>
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="flex items-center justify-center space-x-3 bg-gray-600 text-white p-4 rounded-xl hover:bg-gray-700 transition-all duration-200 transform hover:scale-105 w-full"
            >
              <ArrowLeft className="w-6 h-6" />
              <span className="font-semibold">Go Back</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for what you're looking for..."
                className="w-full px-6 py-4 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
              />
              <Search className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Pages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Popular Destinations</h2>
          <p className="text-xl text-gray-600">Maybe one of these is what you were looking for?</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {popularPages.map((page, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:scale-105 opacity-0"
              style={{animation: `slideUp 0.8s ease-out ${1.1 + index * 0.1}s both`}}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <page.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{page.name}</h3>
              <p className="text-gray-600 mb-6">{page.description}</p>
              <Link to={page.path} className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200">
                Visit Page
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Still Can't Find What You're Looking For?</h2>
            <p className="text-gray-600 mb-6">
              Our support team is here to help you navigate to the right place. 
              We're committed to making your health journey as smooth as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 inline-block">
                Contact Support
              </Link>
              <Link to="/help" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-all duration-200 inline-block">
                Browse Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">FitIndex</span>
            </div>
            <div className="text-gray-400">
              © 2025 FitIndex. Your health, our priority.
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.1); }
          70% { transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }

        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Error404Page;