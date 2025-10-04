import React, { useState } from 'react';

// TEST - Simple working component
function TestApp() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{ color: '#333', fontSize: '3rem', margin: '0 0 20px 0' }}>
          🚀 VIONIX WORKS! 🚀
        </h1>
        <p style={{ color: '#666', fontSize: '1.2rem', margin: '0' }}>
          React is running successfully!
        </p>
        <div style={{ marginTop: '20px' }}>
          <button style={{
            background: '#ff6b6b',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '10px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Click Me!
          </button>
        </div>
      </div>
    </div>
  );
}

// Enhanced Navigation Component with Section Selection
const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSection('home')}>
            <img src="/Vionix-Logo (1).JPG" alt="Vionix Logo" className="w-12 h-10 object-contain" />
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-blue-600">Vionix</h2>
              <span className="text-sm text-gray-500 -mt-1">Wealth Management LLP</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`font-medium transition-colors duration-200 relative ${
                  activeSection === item.id 
                    ? 'text-blue-600' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600" />
                )}
              </button>
            ))}
          </div>
          
          {/* Mobile menu */}
          <div className="md:hidden">
            <select 
              value={activeSection} 
              onChange={(e) => setActiveSection(e.target.value)}
              className="bg-transparent border border-gray-300 rounded px-3 py-1 text-sm"
            >
              {navItems.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Enhanced Hero Component with New Background and Logo
const Hero = () => {
  return (
    <section id="home" className="min-h-screen lg:min-h-[120vh] bg-gradient-to-br from-white via-gray-50 to-blue-50 flex items-center pt-20 relative overflow-hidden">
      {/* New Background Pattern */}
      <div className="absolute inset-0">
        {/* Geometric shapes inspired by logo colors */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-10 transform rotate-45 rounded-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-red-400 to-pink-600 opacity-10 transform -rotate-12 rounded-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-gradient-to-r from-teal-400 to-cyan-600 opacity-10 transform rotate-12 rounded-3xl animate-pulse animation-delay-4000"></div>
        
        {/* Logo-inspired triangular patterns */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float">
            <polygon points="50,10 90,90 10,90" fill="url(#heroYellow)" />
            <defs>
              <linearGradient id="heroYellow">
                <stop offset="0%" stopColor="#FFD700" />
                <stop offset="100%" stopColor="#FFA500" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute top-1/3 right-1/4 w-28 h-28 opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float animation-delay-1000">
            <polygon points="50,10 90,90 10,90" fill="url(#heroRed)" />
            <defs>
              <linearGradient id="heroRed">
                <stop offset="0%" stopColor="#FF4757" />
                <stop offset="100%" stopColor="#C44569" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="absolute bottom-1/3 left-1/3 w-36 h-36 opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full animate-float animation-delay-2000">
            <polygon points="50,10 90,90 10,90" fill="url(#heroTeal)" />
            <defs>
              <linearGradient id="heroTeal">
                <stop offset="0%" stopColor="#00CED1" />
                <stop offset="100%" stopColor="#008B8B" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-20 gap-2 h-full">
            {Array.from({length: 400}).map((_, i) => (
              <div key={i} className="bg-gray-300 rounded-sm animate-pulse" style={{animationDelay: `${i * 20}ms`}}></div>
            ))}
          </div>
        </div>
        
        {/* Floating logo elements */}
        <div className="absolute inset-0">
          {Array.from({length: 6}).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-12 h-8 opacity-5 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${4 + Math.random() * 2}s`
              }}
            >
              <img src="/Vionix-Logo (1).JPG" alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Logo Integration */}
          <div className="mb-8 opacity-0 animate-fadeInUp">
            <div className="flex justify-center items-center gap-4 mb-4">
              <img src="/Vionix-Logo (1).JPG" alt="Vionix Logo" className="w-20 h-16 object-contain" />
              <div className="text-left">
                <h2 className="text-3xl font-bold text-gray-800">Vionix</h2>
                <p className="text-sm text-gray-600">Wealth Management LLP</p>
              </div>
            </div>
          </div>

          {/* Tagline with animation */}
          <div className="mb-6 opacity-0 animate-fadeInUp animation-delay-100">
            <span className="text-orange-600 font-semibold text-lg tracking-wider uppercase">
              Excellence. Innovation. Trust.
            </span>
          </div>
          
          {/* Main heading with staggered animation */}
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 opacity-0 animate-fadeInUp animation-delay-200">
            <span className="text-gray-800">Crafting Wealth,</span><br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-teal-500 animate-gradient">
              Securing Futures
            </span>
          </h1>
          
          {/* Description with animation */}
          <p className="text-xl lg:text-2xl mb-8 text-gray-700 leading-relaxed max-w-3xl mx-auto opacity-0 animate-fadeInUp animation-delay-400">
            Empowering private market players with cutting-edge portfolio management solutions, 
            advanced analytics, and expert oversight for unparalleled efficiency and accuracy.
          </p>
          
          {/* Animated Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
            <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0 animate-slideInLeft animation-delay-600">
              <div className="text-3xl font-bold text-orange-600 mb-2">15+</div>
              <div className="text-gray-600">Years of Excellence</div>
            </div>
            <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0 animate-fadeInUp animation-delay-800">
              <div className="text-3xl font-bold text-red-600 mb-2">₹500Cr+</div>
              <div className="text-gray-600">Assets Under Management</div>
            </div>
            <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0 animate-slideInRight animation-delay-1000">
              <div className="text-3xl font-bold text-teal-600 mb-2">99.9%</div>
              <div className="text-gray-600">System Uptime</div>
            </div>
          </div>
          
          {/* Animated CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fadeInUp animation-delay-1000 mb-20">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-400/25 animate-pulse">
              <span className="flex items-center justify-center gap-2">
                🚀 Start Your Journey
              </span>
            </button>
            <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900 font-semibold py-4 px-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-yellow-400/25">
              <span className="flex items-center justify-center gap-2">
                🔍 Explore Solutions
              </span>
            </button>
          </div>

          {/* Why Choose Vionix Section */}
          <div className="max-w-6xl mx-auto opacity-0 animate-fadeInUp animation-delay-1200 mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-center mb-12">
              Why Choose <span className="text-orange-600">Vionix</span>?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🎯</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Precision & Accuracy</h3>
                <p className="text-gray-600 leading-relaxed">
                  Advanced algorithms and expert oversight ensure precise portfolio optimization and risk management for maximum returns.
                </p>
              </div>
              
              <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🚀</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Innovation & Technology</h3>
                <p className="text-gray-600 leading-relaxed">
                  Cutting-edge technology platform with AI-powered analytics and real-time market data integration for superior insights.
                </p>
              </div>
              
              <div className="text-center bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🛡️</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Trust & Security</h3>
                <p className="text-gray-600 leading-relaxed">
                  SEBI registered and fully compliant with regulatory standards, ensuring your investments are secure and transparent.
                </p>
              </div>
            </div>
          </div>

          {/* Our Services Preview */}
          <div className="max-w-6xl mx-auto opacity-0 animate-fadeInUp animation-delay-1400 mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-center mb-12">
              Our <span className="text-orange-600">Core Services</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '📈', title: 'Portfolio Management', desc: 'Comprehensive portfolio construction and optimization' },
                { icon: '📊', title: 'Risk Analytics', desc: 'Advanced risk assessment and mitigation strategies' },
                { icon: '💼', title: 'Wealth Planning', desc: 'Personalized wealth management solutions' },
                { icon: '🌱', title: 'ESG Investing', desc: 'Sustainable and responsible investment options' }
              ].map((service, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-md rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Client Success Stories */}
          <div className="max-w-6xl mx-auto opacity-0 animate-fadeInUp animation-delay-1600 mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 text-center mb-12">
              Trusted by <span className="text-orange-600">Leading Institutions</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl text-white">🏢</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Corporate Clients</h3>
                    <p className="text-gray-600 text-sm">Fortune 500 Companies</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  "Vionix has transformed our investment strategy with their innovative technology and expert guidance. 
                  Our portfolio performance has exceeded expectations consistently."
                </p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-xl text-white">👥</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">High Net Worth Individuals</h3>
                    <p className="text-gray-600 text-sm">Private Wealth Management</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  "The personalized approach and cutting-edge analytics have helped us achieve our financial goals 
                  while maintaining optimal risk levels. Truly exceptional service."
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="max-w-4xl mx-auto text-center opacity-0 animate-fadeInUp animation-delay-1800">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-12 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                Ready to Transform Your <span className="text-orange-600">Investment Strategy</span>?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Join thousands of satisfied clients who trust Vionix for their portfolio management needs. 
                Get started today with a personalized consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Schedule Free Consultation
                </button>
                <button className="bg-transparent border-2 border-teal-500 text-teal-600 hover:bg-teal-500 hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced About Component with Your Content
const About = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-orange-50 relative overflow-hidden">
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0">
        {/* Logo-inspired geometric shapes */}
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-r from-orange-200 to-red-200 opacity-20 transform rotate-45 rounded-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-200 to-teal-200 opacity-20 transform -rotate-12 rounded-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-yellow-200 to-orange-200 opacity-15 transform rotate-12 rounded-full animate-pulse animation-delay-4000"></div>
        
        {/* Floating logo elements */}
        <div className="absolute inset-0">
          {Array.from({length: 4}).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-10 h-8 opacity-5 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 1.5}s`,
                animationDuration: `${5 + Math.random() * 3}s`
              }}
            >
              <img src="/Vionix-Logo (1).JPG" alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-16 gap-3 h-full">
            {Array.from({length: 256}).map((_, i) => (
              <div key={i} className="bg-gray-400 rounded-sm animate-pulse" style={{animationDelay: `${i * 30}ms`}}></div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 opacity-0 animate-fadeInUp">
            About <span className="text-blue-600">Us</span>
          </h2>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto opacity-0 animate-fadeInUp animation-delay-200 font-light">
            Asset and portfolio management solutions
          </p>
        </div>

        {/* Main Content Section */}
        <div className="mb-20 opacity-0 animate-fadeInUp animation-delay-400">
          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-8 leading-tight text-center">
              Revamp your portfolio management with 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> innovative, tailored solutions</span> 
              and comprehensive managed services.
            </h3>
            
            <div className="space-y-8 text-lg lg:text-xl text-gray-600 leading-relaxed">
              <p>
                Vionix provides portfolio management solution that leverages technology and expert oversight, 
                enabling private market players to achieve unparalleled efficiency and accuracy.
              </p>
              
              <p>
                By integrating advanced analytics and domain expertise, Vionix empowers investors to make informed decisions, 
                optimize their strategies, and drive growth. Our innovative ideas provides real-time insights and comprehensive 
                reporting capabilities, ensuring you stay ahead of the curve.
              </p>
              
              <p>
                With personalized support and guidance from our expert-managed services, 
                Vionix helps you navigate complex investment landscapes with confidence.
              </p>
            </div>
          </div>
        </div>

        {/* Operating Models Section */}
        <div className="opacity-0 animate-fadeInUp animation-delay-600">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Choose the operating model that fits you
            </h3>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We know needs differ and one size, or solution, does not fit all. That's why we provide solution options 
              that allow you to choose what you need, and when - complete with our expert team to help you be more effective, agile and efficient.
            </p>
          </div>

          {/* Operating Models Cards */}
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Complete Control */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">👑</span>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Complete Control</h4>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Gain greater control and enable smarter decision making across your whole portfolio with everything from 
                portfolio construction and optimization, analysis and risk to trading, across key metrics including ESG, all in one place.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Want managed services? This is available, so you benefit from complete transparency and control of your technology and data.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Portfolio construction & optimization
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Risk analysis & management
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  ESG metrics integration
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  Complete transparency
                </li>
              </ul>
            </div>

            {/* Managed Service */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative">
              <div className="absolute -top-4 right-8 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold">
                Recommended
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🤝</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">Managed Service</h4>
              <p className="text-lg leading-relaxed mb-6 text-white/90">
                Expert team manages data collection, reconciliation, and reporting, ensuring accuracy and oversight. 
                Benefit from complete transparency and control of your technology and data.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  Expert data management
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  Automated reconciliation
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  Comprehensive reporting
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  Dedicated support team
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced Solutions Component
const Solutions = () => {
  return (
    <section id="solutions" className="py-16 lg:py-24 bg-gradient-to-br from-teal-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Geometric shapes */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-teal-200 to-cyan-200 opacity-15 transform rotate-12 rounded-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-blue-200 to-indigo-200 opacity-15 transform -rotate-45 rounded-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-r from-orange-200 to-yellow-200 opacity-10 transform rotate-45 rounded-full animate-pulse animation-delay-4000"></div>
        
        {/* Floating logo elements */}
        <div className="absolute inset-0">
          {Array.from({length: 5}).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-8 h-6 opacity-5 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 1.2}s`,
                animationDuration: `${6 + Math.random() * 2}s`
              }}
            >
              <img src="/Vionix-Logo (1).JPG" alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-lg tracking-wider uppercase mb-4 block">
            Our Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Investment Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Leveraging cutting-edge technology and deep market expertise to deliver 
            superior investment outcomes across all asset classes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { 
              icon: '📈', 
              title: 'Portfolio Construction', 
              desc: 'Advanced optimization algorithms with real-time market data integration',
              features: ['Multi-asset optimization', 'Risk-adjusted returns', 'Dynamic rebalancing']
            },
            { 
              icon: '🛡️', 
              title: 'Risk Management', 
              desc: 'Comprehensive risk assessment and mitigation strategies',
              features: ['VaR modeling', 'Stress testing', 'Scenario analysis']
            },
            { 
              icon: '📊', 
              title: 'Performance Analytics', 
              desc: 'Real-time insights and comprehensive reporting capabilities',
              features: ['Attribution analysis', 'Benchmark comparison', 'Custom reporting']
            },
            { 
              icon: '🌱', 
              title: 'ESG Integration', 
              desc: 'Environmental, Social, and Governance metrics integration',
              features: ['ESG scoring', 'Impact measurement', 'Sustainable investing']
            }
          ].map((solution, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="text-4xl mb-6 text-center">{solution.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{solution.title}</h3>
              <p className="text-gray-600 mb-6 text-center">{solution.desc}</p>
              <ul className="space-y-2">
                {solution.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Choose Vionix Section */}
        <div className="bg-slate-900 rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Vionix?</h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Trusted by leading institutions for our innovative approach and proven track record
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-gray-900 font-bold">AI</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">AI-Powered Analytics</h4>
              <p className="text-gray-300">Advanced machine learning algorithms for superior investment insights and decision-making</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-gray-900 font-bold">24/7</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Round-the-Clock Monitoring</h4>
              <p className="text-gray-300">Continuous market surveillance and portfolio optimization across global time zones</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-gray-900 font-bold">SEBI</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Regulatory Compliance</h4>
              <p className="text-gray-300">Fully SEBI registered and compliant with all regulatory requirements and best practices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced Contact Component
const Contact = () => {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-gradient-to-br from-orange-50 via-white to-red-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Geometric shapes */}
        <div className="absolute top-20 left-20 w-88 h-88 bg-gradient-to-r from-orange-200 to-red-200 opacity-15 transform rotate-45 rounded-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-76 h-76 bg-gradient-to-r from-yellow-200 to-orange-200 opacity-15 transform -rotate-12 rounded-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r from-red-200 to-pink-200 opacity-10 transform rotate-12 rounded-full animate-pulse animation-delay-4000"></div>
        
        {/* Floating logo elements */}
        <div className="absolute inset-0">
          {Array.from({length: 4}).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-10 h-8 opacity-5 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 1.8}s`,
                animationDuration: `${7 + Math.random() * 2}s`
              }}
            >
              <img src="/Vionix-Logo (1).JPG" alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600">Ready to transform your portfolio management?</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">📍</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">Office</h4>
                <p className="text-gray-600">339, Tower B3, Spaze I Tech Park<br/>Sector-49, Gurugram, Haryana-122018</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">📞</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">Phone</h4>
                <p className="text-gray-600">+91-124-4056631</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-xl">✉️</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">Email</h4>
                <p className="text-gray-600">info@vionix.co.in</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <form className="space-y-6">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none" />
              <input type="email" placeholder="Your Email" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none" />
              <textarea rows={5} placeholder="Your Message" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-vertical"></textarea>
              <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Simple Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-blue-400 mb-2">Vionix</h3>
            <p className="text-yellow-400 text-sm font-medium mb-4">Crafting Wealth, Securing Futures</p>
            <p className="text-gray-300">Empowering investors with innovative portfolio management solutions.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-blue-400">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-blue-400">About</a></li>
              <li><a href="#solutions" className="text-gray-300 hover:text-blue-400">Solutions</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-blue-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-blue-400">Portfolio Management</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400">Investment Solutions</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400">Risk Assessment</a></li>
              <li><a href="#" className="text-gray-300 hover:text-blue-400">ESG Integration</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-300 text-sm mb-2">📞 +91-124-4056631</p>
            <p className="text-gray-300 text-sm mb-2">✉️ info@vionix.co.in</p>
            <p className="text-gray-300 text-sm">🌐 www.vionix.co.in</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Vionix Wealth Management LLP. All rights reserved. | LLPIN: ACP-8819
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component with Section Navigation
function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return <Hero />;
      case 'about':
        return <About />;
      case 'solutions':
        return <Solutions />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
