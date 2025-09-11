import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Database, Mail, Calendar, BarChart, ShoppingCart, MessageSquare, X } from 'lucide-react';

const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const openModal = (product: any) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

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

  const products = [
    {
      icon: Mail,
      title: 'E-posta Otomasyonu',
      description: 'Müşteri e-postalarını otomatik kategorize edin, yanıtlayın ve takip edin.',
      features: ['Otomatik kategorileme', 'Akıllı yanıtlar', 'Takip sistemi'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Database,
      title: 'Veri Senkronizasyonu',
      description: 'Farklı sistemler arasında veri akışını otomatikleştirin ve senkronize edin.',
      features: ['Gerçek zamanlı senkronizasyon', 'Hata yönetimi', 'Veri doğrulama'],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Calendar,
      title: 'Randevu Yönetimi',
      description: 'Müşteri randevularını otomatik planlayın ve hatırlatma gönderin.',
      features: ['Otomatik planlama', 'Hatırlatma sistemi', 'Takvim entegrasyonu'],
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: BarChart,
      title: 'Raporlama Sistemi',
      description: 'İş verilerinizi otomatik toplayın ve görsel raporlar oluşturun.',
      features: ['Otomatik veri toplama', 'Görsel raporlar', 'Zamanlanmış raporlar'],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: ShoppingCart,
      title: 'E-ticaret Otomasyonu',
      description: 'Sipariş süreçlerini otomatikleştirin ve müşteri deneyimini iyileştirin.',
      features: ['Sipariş işleme', 'Stok yönetimi', 'Müşteri bildirimleri'],
      color: 'from-red-500 to-red-600',
    },
    {
      icon: MessageSquare,
      title: 'Müşteri Hizmetleri',
      description: 'Müşteri destek taleplerini otomatik yönlendirin ve çözüm sağlayın.',
      features: ['Otomatik yönlendirme', 'Chatbot entegrasyonu', 'Ticket sistemi'],
      color: 'from-indigo-500 to-indigo-600',
    },
  ];

  return (
    <section id="products" className="section section-gray">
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
            Otomasyon{' '}
            <span className="text-gradient">
              Çözümlerimiz
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="section-description"
          >
            İş süreçlerinizi optimize eden, zaman kazandıran ve verimliliği artıran 
            özel otomasyon çözümlerimizi keşfedin.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openModal(product)}
              className="card p-8 group cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${product.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <product.icon className="h-8 w-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold card-title mb-4 group-hover:text-primary-600 transition-colors duration-300">
                {product.title}
              </h3>

              <p className="card-description mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm card-description">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-32 pt-24"
        >
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Özel İhtiyaçlarınız İçin Çözüm
            </h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Standart çözümlerimiz size uygun değil mi? Özel ihtiyaçlarınıza göre 
              özelleştirilmiş otomasyon çözümleri geliştirebiliriz.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl border-0"
            >
              Özel Proje İsteyin
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${selectedProduct.color} rounded-lg flex items-center justify-center`}>
                  <selectedProduct.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary dark:text-white">
                  {selectedProduct.title}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-6">
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {selectedProduct.description}
              </p>

              <div>
                <h4 className="text-lg font-semibold text-primary dark:text-white mb-4">
                  Özellikler
                </h4>
                <ul className="space-y-3">
                  {selectedProduct.features.map((feature: string, featureIndex: number) => (
                    <li key={featureIndex} className="flex items-center text-gray-600 dark:text-gray-300">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-primary dark:text-white mb-3">
                  Nasıl Çalışır?
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Bu otomasyon çözümü, n8n platformu üzerinde geliştirilmiş özel workflow'lar ile 
                  iş süreçlerinizi optimize eder. Mevcut sistemlerinizle kolayca entegre olur ve 
                  minimum teknik bilgi gerektirir.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
              <button
                onClick={closeModal}
                className="px-6 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
              >
                Kapat
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                İletişime Geç
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default ProductsSection;
