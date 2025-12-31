import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Target, Lightbulb, Zap } from 'lucide-react';

const AboutSection: React.FC = () => {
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

  const features = [
    {
      icon: Settings,
      title: 'Özel Otomasyon Çözümleri',
      description: 'Her işletmenin ihtiyacına özel otomasyon sistemleri geliştiriyoruz.',
    },
    {
      icon: Target,
      title: 'Hedef Odaklı Yaklaşım',
      description: 'İşletmenizin hedeflerine ulaşması için en uygun otomasyonu tasarlıyoruz.',
    },
    {
      icon: Lightbulb,
      title: 'Yaratıcı Çözümler',
      description: 'Karmaşık iş süreçlerini basit ve etkili otomasyonlara dönüştürüyoruz.',
    },
    {
      icon: Zap,
      title: 'Abonelik Modeli',
      description: 'Esnek abonelik seçenekleri ile bütçenize uygun çözümler sunuyoruz.',
    },
  ];

  return (
    <section id="about" className="section section-white">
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
            Hakkımızda
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-description"
          >
            İşletmenizi dijital dönüşümle geleceğe taşıyoruz
          </motion.p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Ana İçerik */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <motion.h3
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold text-primary mb-8"
            >
              İşletmeniz İçin{' '}
              <span className="text-gradient">
                Özel Otomasyon Çözümleri
              </span>
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-xl text-secondary leading-relaxed max-w-3xl mx-auto"
            >
              Farklı sektörlerden işletmelerin ihtiyaçlarını analiz ederek, 
              onlara özel otomasyon sistemleri geliştiriyoruz. Abonelik modeli 
              ile esnek ödeme seçenekleri sunarak, işletmenizin büyümesine 
              katkıda bulunuyoruz.
            </motion.p>
          </motion.div>

          {/* Özellikler Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card text-center hover:scale-105 transition-transform duration-300"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-primary mb-4">
                  {feature.title}
                </h4>
                <p className="text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Alt Bilgi */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 border border-primary-200">
              <h4 className="text-2xl font-bold text-primary mb-4">
                Neden Flowen?
              </h4>
              <p className="text-lg text-secondary leading-relaxed max-w-2xl mx-auto">
                Teknoloji ve iş süreçlerini birleştirerek, işletmenizin 
                verimliliğini artırıyor ve maliyetlerinizi düşürüyoruz. 
                Her projede müşteri memnuniyetini ön planda tutuyoruz.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
