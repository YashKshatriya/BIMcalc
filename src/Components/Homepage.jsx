import React, { useState } from 'react';
import { Calculator, User, Activity, Heart, TrendingUp, Star, Menu, X } from 'lucide-react';

const Homepage = () => {
  const [bmiData, setBmiData] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'male',
    unit: 'metric' // metric or imperial
  });
  const [bmiResult, setBmiResult] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const calculateBMI = () => {
    const { weight, height, age, gender, unit } = bmiData;
    
    if (!weight || !height || !age) {
      alert('Please enter weight, height and age');
      return;
    }

    let bmiValue;
    
    if (unit === 'metric') {
      // BMI = weight (kg) / height (m)²
      const heightInMeters = parseFloat(height) / 100;
      bmiValue = parseFloat(weight) / (heightInMeters * heightInMeters);
    } else {
      // BMI = (weight (lbs) / height (inches)²) × 703
      bmiValue = (parseFloat(weight) / (parseFloat(height) * parseFloat(height))) * 703;
    }

    let category = '';
    let color = '';
    let advice = '';

    if (bmiValue < 18.5) {
      category = 'Underweight';
      color = 'text-blue-600';
      advice = 'Consider consulting with a healthcare provider about healthy weight gain strategies.';
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      category = 'Normal weight';
      color = 'text-green-600';
      advice = 'Great! You have a healthy weight. Maintain your current lifestyle.';
    } else if (bmiValue >= 25 && bmiValue < 30) {
      category = 'Overweight';
      color = 'text-yellow-600';
      advice = 'Consider adopting a balanced diet and regular exercise routine.';
    } else {
      category = 'Obese';
      color = 'text-red-600';
      advice = 'Consider consulting with a healthcare provider for a personalized weight management plan.';
    }

    setBmiResult({
      value: bmiValue.toFixed(1),
      category,
      color,
      advice
    });
  };

  const handleInputChange = (e) => {
    setBmiData({
      ...bmiData,
      [e.target.name]: e.target.value
    });
  };

  const handleUnitChange = (newUnit) => {
    setBmiData({
      ...bmiData,
      unit: newUnit,
      weight: '',
      height: ''
    });
    setBmiResult(null);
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
              <a href="/home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Home</a>
              <a href="/About" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">About</a>
              <a href="/history" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">History</a>
              <a href="/" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
                Sign Up
              </a>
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
                <a href="/home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4">Home</a>
                <a href="/about" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4">About</a>
                <a href="/history" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4">History</a>
                <a href="/" className="mx-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 inline-block text-center">
                  Sign Up
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 opacity-0" style={{animation: 'fadeIn 1s ease-out forwards'}}>
              Calculate Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> BMI</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto opacity-0" style={{animation: 'fadeIn 1s ease-out 0.2s both'}}>
              Track your health journey with our accurate BMI calculator. Get instant results and personalized health insights.
            </p>
          </div>
        </div>
      </div>

      {/* BMI Calculator Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 opacity-0" style={{animation: 'slideUp 1s ease-out 0.4s both'}}>
          <div className="text-center mb-8">
            <Calculator className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">BMI Calculator</h2>
            <p className="text-gray-600">Enter your measurements to calculate your Body Mass Index</p>
          </div>

          {/* Unit Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                onClick={() => handleUnitChange('metric')}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  bmiData.unit === 'metric'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Metric
              </button>
              <button
                onClick={() => handleUnitChange('imperial')}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  bmiData.unit === 'imperial'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Imperial
              </button>
            </div>
          </div>

          {/* Input Form */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Weight Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weight ({bmiData.unit === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                name="weight"
                value={bmiData.weight}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                placeholder={`Enter weight in ${bmiData.unit === 'metric' ? 'kg' : 'lbs'}`}
              />
            </div>

            {/* Height Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Height ({bmiData.unit === 'metric' ? 'cm' : 'inches'})
              </label>
              <input
                type="number"
                name="height"
                value={bmiData.height}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                placeholder={`Enter height in ${bmiData.unit === 'metric' ? 'cm' : 'inches'}`}
              />
            </div>

            {/* Age Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age (years)
              </label>
              <input
                type="number"
                name="age"
                min="2"
                max="120"
                value={bmiData.age}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                placeholder="Enter your age"
              />
            </div>

            {/* Gender Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleInputChange({ target: { name: 'gender', value: 'male' } })}
                  className={`py-3 px-4 rounded-lg border transition-all duration-200 ${
                    bmiData.gender === 'male'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange({ target: { name: 'gender', value: 'female' } })}
                  className={`py-3 px-4 rounded-lg border transition-all duration-200 ${
                    bmiData.gender === 'female'
                      ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-pink-500'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center mb-8">
            <button
              onClick={calculateBMI}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
            >
              Calculate BMI
            </button>
          </div>

          {/* BMI Result */}
          {bmiResult && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 text-center animate-fade-in">
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-800">{bmiResult.value}</span>
                <span className="text-gray-600 ml-2">BMI</span>
              </div>
              <div className={`text-2xl font-semibold mb-3 ${bmiResult.color}`}>
                {bmiResult.category}
              </div>
              <p className="text-gray-600 max-w-md mx-auto">
                {bmiResult.advice}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* BMI Categories Reference */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">BMI Categories</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-blue-600 font-semibold">Underweight</div>
              <div className="text-gray-600">Below 18.5</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-green-600 font-semibold">Normal weight</div>
              <div className="text-gray-600">18.5 - 24.9</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg text-center">
              <div className="text-yellow-600 font-semibold">Overweight</div>
              <div className="text-gray-600">25 - 29.9</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg text-center">
              <div className="text-red-600 font-semibold">Obese</div>
              <div className="text-gray-600">30 and above</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose FitIndex?</h2>
            <p className="text-xl text-gray-600">Comprehensive health tracking made simple</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-300">
              <Heart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Accurate Results</h3>
              <p className="text-gray-600">Get precise BMI calculations using medically recognized formulas.</p>
            </div>
            
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-300">
              <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Monitor your health journey with detailed tracking and insights.</p>
            </div>
            
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-300">
              <Star className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Personalized Advice</h3>
              <p className="text-gray-600">Receive tailored health recommendations based on your BMI category.</p>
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

        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Homepage;