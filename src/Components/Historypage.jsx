import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, History, TrendingUp, Calendar, User, Weight, Ruler, Trash2, Eye, Menu, X, Plus, BarChart3, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Helper function to calculate BMI
const calculateBMI = (weight, height, unit = 'metric') => {
  if (!weight || !height) return 0;
  
  let bmi;
  if (unit === 'metric') {
    // Convert height from cm to meters
    const heightInMeters = height / 100;
    bmi = weight / (heightInMeters * heightInMeters);
  } else {
    // Imperial units (lbs and inches)
    bmi = (weight / (height * height)) * 703;
  }
  
  return parseFloat(bmi.toFixed(1));
};

// Helper function to get BMI category
const getCategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Helper function to get color based on BMI
const getColor = (bmi) => {
  if (bmi < 18.5) return 'text-yellow-600';
  if (bmi < 25) return 'text-green-600';
  if (bmi < 30) return 'text-orange-600';
  return 'text-red-600';
};

const HistoryPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [historyData, setHistoryData] = useState([
    {
      id: 1,
      date: '2025-08-25',
      weight: 70,
      height: 175,
      bmi: 22.9,
      category: 'Normal weight',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      id: 2,
      date: '2025-07-20',
      weight: 72,
      height: 175,
      bmi: 23.5,
      category: 'Normal weight',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [newEntry, setNewEntry] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'male',
    unit: 'metric',
    date: new Date().toISOString().split('T')[0]
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEntry(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddEntry = () => {
    const { weight, height, age, gender, unit, date } = newEntry;
    
    if (!weight || !height || !age || !date) {
      alert('Please fill in all fields');
      return;
    }

    const bmiValue = calculateBMI(weight, height, unit);
    
    const entry = {
      id: Date.now(),
      date,
      weight: parseFloat(weight),
      height: parseFloat(height),
      age: parseInt(age),
      gender,
      unit,
      bmi: bmiValue,
      category: getCategory(bmiValue),
      color: getColor(bmiValue)
    };

    setHistoryData([entry, ...historyData]);
    setNewEntry({
      weight: '',
      height: '',
      age: '',
      gender: 'male',
      unit: 'metric',
      date: new Date().toISOString().split('T')[0]
    });
    setShowAddForm(false);
  };

  const handleDeleteEntry = (id) => {
    setHistoryData(historyData.filter(entry => entry.id !== id));
  };

  const getProgressTrend = () => {
    if (historyData.length < 2) return null;
    
    const latest = historyData[0].bmi;
    const previous = historyData[1].bmi;
    const difference = latest - previous;
    
    return {
      difference: difference.toFixed(1),
      isIncreasing: difference > 0,
      isDecreasing: difference < 0
    };
  };

  const trend = getProgressTrend();

  const exportData = () => {
    const dataStr = JSON.stringify(historyData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'bmi-history.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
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
                <Link to="/home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4 py-2">Home</Link>
                <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 px-4 py-2">About</Link>
                <Link to="/history" className="text-blue-600 font-semibold px-4 py-2">History</Link>
                <Link to="/register" className="mx-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-center">
                  Sign Up
                </Link>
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
              BMI
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> History</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto opacity-0" style={{animation: 'fadeIn 1s ease-out 0.2s both'}}>
              Track your health journey over time. Monitor your progress and stay motivated with your BMI history.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      {historyData.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 opacity-0" style={{animation: 'slideUp 1s ease-out 0.4s both'}}>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <BarChart3 className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{historyData[0].bmi}</div>
              <div className="text-sm text-gray-600">Current BMI</div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{historyData.length}</div>
              <div className="text-sm text-gray-600">Total Records</div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {trend ? `${trend.difference > 0 ? '+' : ''}${trend.difference}` : '--'}
              </div>
              <div className="text-sm text-gray-600">Recent Change</div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <User className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <div className={`text-lg font-bold ${historyData[0].color}`}>{historyData[0].category}</div>
              <div className="text-sm text-gray-600">Current Status</div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 opacity-0" style={{animation: 'slideUp 1s ease-out 0.6s both'}}>
          {/* Header with Actions */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center mb-4 md:mb-0">
              <History className="w-8 h-8 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">Your BMI History</h2>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Entry
              </button>
              {historyData.length > 0 && (
                <button
                  onClick={exportData}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-all duration-200 flex items-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </button>
              )}
            </div>
          </div>

          {/* Add Entry Form */}
          {showAddForm && (
            <div className="bg-gray-50 rounded-xl p-6 mb-8 animate-fade-in">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Entry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={newEntry.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight ({newEntry.unit === 'metric' ? 'kg' : 'lbs'})
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={newEntry.weight}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter weight"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height ({newEntry.unit === 'metric' ? 'cm' : 'inches'})
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={newEntry.height}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter height"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={newEntry.age}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter age"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    value={newEntry.gender}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit System</label>
                  <select
                    name="unit"
                    value={newEntry.unit}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="metric">Metric</option>
                    <option value="imperial">Imperial</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={handleAddEntry}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200"
                >
                  Add Entry
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* History List */}
          {historyData.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-500 mb-2">No History Yet</h3>
              <p className="text-gray-400 mb-6">Start tracking your BMI by adding your first entry</p>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
              >
                Add Your First Entry
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {historyData.map((entry, index) => (
                <div
                  key={entry.id}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-all duration-200"
                  style={{animation: `fadeIn 0.5s ease-out ${0.8 + index * 0.1}s both`}}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="flex-1 mb-4 md:mb-0">
                      <div className="flex items-center mb-2">
                        <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-600">{entry.date}</span>
                        <span className="mx-2 text-gray-300">•</span>
                        <span className="text-sm text-gray-600 capitalize">{entry.gender}, {entry.age} years</span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center">
                          <Weight className="w-4 h-4 text-blue-500 mr-2" />
                          <span>{entry.weight} {entry.unit === 'metric' ? 'kg' : 'lbs'}</span>
                        </div>
                        <div className="flex items-center">
                          <Ruler className="w-4 h-4 text-green-500 mr-2" />
                          <span>{entry.height} {entry.unit === 'metric' ? 'cm' : 'in'}</span>
                        </div>
                        <div className="flex items-center">
                          <BarChart3 className="w-4 h-4 text-purple-500 mr-2" />
                          <span className="font-semibold">{entry.bmi} BMI</span>
                        </div>
                        <div className={`font-semibold ${entry.color}`}>
                          {entry.category}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedEntry(entry)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200"
                        title="Delete Entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Entry Details</h3>
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="text-3xl font-bold text-gray-800">{selectedEntry.bmi}</div>
                <div className={`text-lg font-semibold ${selectedEntry.color} mb-2`}>
                  {selectedEntry.category}
                </div>
                <div className="text-sm text-gray-600">{selectedEntry.date}</div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-medium">{selectedEntry.weight} {selectedEntry.unit === 'metric' ? 'kg' : 'lbs'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Height:</span>
                  <span className="font-medium">{selectedEntry.height} {selectedEntry.unit === 'metric' ? 'cm' : 'in'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span className="font-medium">{selectedEntry.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium capitalize">{selectedEntry.gender}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default HistoryPage;