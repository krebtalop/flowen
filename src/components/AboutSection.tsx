import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Lightbulb } from 'lucide-react';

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
      icon: Users,
      title: 'Uzman Ekip',
      description: 'n8n konusunda deneyimli iki kişilik uzman ekibimizle çalışın.',
    },
    {
      icon: Target,
      title: 'Hedef Odaklı',
      description: 'Her projede müşteri hedeflerine odaklanarak çözümler geliştiriyoruz.',
    },
    {
      icon: Lightbulb,
      title: 'Yaratıcı Çözümler',
      description: 'Karmaşık iş süreçlerini basit ve etkili otomasyonlara dönüştürüyoruz.',
    },
    {
      icon: Target,
      title: 'Teknik Mükemmellik',
      description: 'En güncel teknolojiler ve best practice\'ler ile kod kalitesi garantisi.',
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
            İş Otomasyonunda{' '}
            <span className="text-gradient">
              Uzman Ekibiz
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-description"
          >
            n8n ile iş süreçlerinizi otomatikleştiren, verimliliği artıran ve 
            maliyetleri düşüren çözümler geliştiren iki kişilik uzman ekibiyiz.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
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
              Neden Bizimle Çalışmalısınız?
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-lg text-secondary mb-8 leading-relaxed"
            >
              Yıllarca süren deneyimimiz ve n8n platformundaki uzmanlığımızla, 
              işletmenizin ihtiyaçlarına özel otomasyon çözümleri geliştiriyoruz. 
              Her projede müşteri memnuniyetini ön planda tutarak, kaliteli ve 
              sürdürülebilir çözümler sunuyoruz.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
