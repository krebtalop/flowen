import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap, Shield, Clock } from 'lucide-react';

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const stats = [
    { icon: Zap, value: '500+', label: 'Otomasyon Projesi' },
    { icon: Shield, value: '%99.9', label: 'Uptime Garantisi' },
    { icon: Clock, value: '24/7', label: 'Destek Hizmeti' },
  ];

  return (
    <section id="home" className="hero">
      {/* Background Elements */}
      <div className="hero-bg"></div>
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      <div className="hero-content">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-text"
        >
          {/* Badge */}

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="hero-title"
          >
            İşinizi{' '}
            <span className="hero-title-gradient">
              Otomatikleştirin
            </span>
            <br />
            Verimliliği Artırın
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="hero-subtitle"
          >
            n8n tabanlı otomasyon çözümleri ile iş süreçlerinizi optimize edin, 
            zaman kazanın ve hataları minimize edin.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="hero-buttons"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-lg"
            >
              Ücretsiz Demo İsteyin
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-lg"
            >
              <Play className="mr-2 h-5 w-5" />
              Nasıl Çalışır?
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="hero-stats"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="hero-stat"
              >
                <div className="hero-stat-icon">
                  <stat.icon className="h-6 w-6 text-primary-600" />
                </div>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="hero-scroll-indicator"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hero-scroll-mouse"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="hero-scroll-dot"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
