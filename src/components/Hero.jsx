import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, Settings } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { title: 'Advanced Analytics', subtitle: 'Real-time insights' },
    { title: 'Expert Oversight', subtitle: 'Domain expertise' },
    { title: 'Tailored Solutions', subtitle: 'Personalized strategies' },
  ];

  const floatingCards = [
    {
      icon: TrendingUp,
      title: 'Portfolio Growth',
      description: 'Optimized strategies for maximum returns',
      delay: 0,
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Comprehensive risk assessment',
      delay: 0.2,
    },
    {
      icon: Settings,
      title: 'Technology Driven',
      description: 'Advanced analytics platform',
      delay: 0.4,
    },
  ];

  return (
    <section id="home" className="min-h-screen gradient-bg flex items-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000">
          <polygon
            fill="rgba(255,255,255,0.1)"
            points="0,1000 1000,0 1000,1000"
          />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Crafting Wealth,{' '}
              <span className="text-secondary-400">Securing Futures</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl mb-8 text-white/90 leading-relaxed"
            >
              Revamp your portfolio management with innovative, tailored
              solutions and comprehensive managed services.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center"
                >
                  <h3 className="font-semibold text-lg mb-1">{stat.title}</h3>
                  <p className="text-white/80 text-sm">{stat.subtitle}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-primary"
              >
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('about')}
                className="btn-secondary"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="space-y-6">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: card.delay + 0.6 }}
                  className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white transform ${
                    index === 0
                      ? 'animate-float translate-x-12'
                      : index === 1
                      ? 'animate-float-delayed'
                      : 'animate-float-delayed-2 translate-x-6'
                  }`}
                >
                  <card.icon className="w-8 h-8 text-secondary-400 mb-4" />
                  <h4 className="text-lg font-semibold mb-2">{card.title}</h4>
                  <p className="text-white/80 text-sm">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
