import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  Users, 
  Zap,
  ArrowRight
} from 'lucide-react';

const BenefitsSection: React.FC = () => {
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

  const benefits = [
    {
      icon: Clock,
      title: 'Zaman Tasarrufu',
      description: 'Manuel işlemleri otomatikleştirerek günde 4-6 saat zaman kazanın.',
      stats: 'Günde 4-6 saat',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: DollarSign,
      title: 'Maliyet Azaltma',
      description: 'İş gücü maliyetlerini %40-60 oranında azaltın.',
      stats: '%40-60 tasarruf',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: TrendingUp,
      title: 'Verimlilik Artışı',
      description: 'İş süreçlerinizi optimize ederek verimliliği %200 artırın.',
      stats: '%200 artış',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Shield,
      title: 'Hata Azaltma',
      description: 'İnsan hatalarını minimize ederek %95 doğruluk oranı sağlayın.',
      stats: '%95 doğruluk',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Users,
      title: 'Müşteri Memnuniyeti',
      description: 'Hızlı yanıt süreleri ile müşteri memnuniyetini artırın.',
      stats: '%90 memnuniyet',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Zap,
      title: '7/24 Çalışma',
      description: 'Otomasyonlarınız gece gündüz kesintisiz çalışır.',
      stats: '7/24 aktif',
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  const whyAutomate = [
    'Manuel işlemler zaman kaybettirir',
    'İnsan hataları maliyetli olabilir',
    'Müşteri beklentileri artıyor',
    'Rekabet avantajı gerekiyor',
    'Ölçeklenebilirlik zorlaşıyor',
  ];

  return (
    <section id="benefits" className="section section-white">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="section-header"
        >
          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Neden{' '}
            <span className="text-gradient">
              Otomasyon?
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-description"
          >
            İşletmenizi geleceğe hazırlayın. Otomasyon ile verimliliği artırın, 
            maliyetleri düşürün ve rekabet avantajı elde edin.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Why Automate */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl md:text-3xl font-bold text-primary mb-6"
            >
              İşletmeniz Neden Otomasyona İhtiyaç Duyuyor?
            </motion.h3>

            <motion.div
              variants={itemVariants}
              className="space-y-4 mb-8"
            >
              {whyAutomate.map((reason, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center space-x-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span className="text-secondary">{reason}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6"
            >
              <h4 className="text-lg font-semibold text-primary mb-2">
                Çözüm: n8n Otomasyonu
              </h4>
              <p className="text-secondary">
                Bu sorunları çözmek ve işletmenizi bir üst seviyeye taşımak için 
                güçlü otomasyon çözümlerimizi kullanın.
              </p>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-12 w-12 text-white" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-2">
                  Otomasyon Gücü
                </h4>
                <p className="text-secondary">
                  İş süreçlerinizi optimize edin
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="card p-8 text-center group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className="h-8 w-8 text-white" />
              </div>

              {/* Stats */}
              <div className="text-3xl font-bold text-primary mb-2">
                {benefit.stats}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-primary mb-4">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-secondary leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default BenefitsSection;
