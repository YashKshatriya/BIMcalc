import React, { useState } from 'react';
import { Activity, Users, Target, Award, Heart, Shield, TrendingUp, Star, Menu, X, CheckCircle, Zap } from 'lucide-react';

const AboutUsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Medical Officer",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      description: "15+ years in preventive medicine and health technology"
    },
    {
      name: "Michael Rodriguez",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "Full-stack developer passionate about health tech solutions"
    },
    {
      name: "Emily Watson",
      role: "UX Designer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "Creating intuitive experiences that make health accessible"
    }
  ];

  const stats = [
    { number: "1M+", label: "Users Worldwide", icon: Users },
    { number: "50M+", label: "BMI Calculations", icon: Target },
    { number: "99.9%", label: "Accuracy Rate", icon: Award },
    { number: "4.9/5", label: "User Rating", icon: Star }
  ];

  const values = [
    {
      icon: Heart,
      title: "Health First",
      description: "We prioritize your wellbeing above all else, providing tools that genuinely help improve your health journey.",
      color: "text-red-500"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "Your health data is protected with enterprise-grade security. We never share your personal information.",
      color: "text-blue-500"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We constantly evolve our platform with the latest health science and technology to serve you better.",
      color: "text-yellow-500"
    },
    {
      icon: CheckCircle,
      title: "Accuracy",
      description: "All our calculations are based on medically recognized formulas and validated by health professionals.",
      color: "text-green-500"
    }
  ];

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
              <a href="/about" className="text-blue-600 font-semibold">About</a>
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
                <a href="/about" className="text-blue-600 font-semibold px-4">About</a>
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
              About
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> FitIndex</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto opacity-0" style={{animation: 'fadeIn 1s ease-out 0.2s both'}}>
              We're on a mission to make health tracking accessible, accurate, and actionable for everyone. 
              Your wellness journey starts with understanding your body.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 opacity-0" style={{animation: 'slideUp 1s ease-out 0.4s both'}}>
          <div className="text-center mb-8">
            <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At FitIndex, we believe that everyone deserves access to reliable health information. 
              Our BMI calculator is just the beginning of a comprehensive health platform designed 
              to empower individuals with the knowledge and tools they need to make informed decisions 
              about their wellbeing.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Trusted by Millions</h2>
            <p className="text-xl text-gray-600">Making a real impact on global health</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-300 opacity-0"
                style={{animation: `fadeIn 0.8s ease-out ${0.6 + index * 0.1}s both`}}
              >
                <stat.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Core Values</h2>
          <p className="text-xl text-gray-600">The principles that guide everything we do</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 opacity-0"
              style={{animation: `slideUp 0.8s ease-out ${0.8 + index * 0.1}s both`}}
            >
              <value.icon className={`w-12 h-12 ${value.color} mb-4`} />
              <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The experts behind FitIndex</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 opacity-0"
                style={{animation: `fadeIn 0.8s ease-out ${1.2 + index * 0.1}s both`}}
              >
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 p-1">
                  <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center">
                    <Users className="w-16 h-16 text-gray-500" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <div className="text-blue-600 font-semibold mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-xl p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                FitIndex was born from a simple observation: health information should be accessible, 
                accurate, and easy to understand. Too many people struggle with complex medical jargon 
                and unreliable health tools online.
              </p>
              <p>
                Founded in 2023 by a team of healthcare professionals and technology experts, 
                we set out to create the most reliable and user-friendly BMI calculator on the web. 
                But our vision extends far beyond BMI – we're building a comprehensive health platform 
                that empowers individuals to take control of their wellness journey.
              </p>
              <p>
                Today, FitIndex serves over one million users worldwide, providing accurate health 
                calculations and personalized insights that help people make informed decisions 
                about their health and lifestyle.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Health Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join millions of users who trust FitIndex for accurate health calculations and personalized insights.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105">
            Calculate Your BMI Now
          </button>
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

export default AboutUsPage;