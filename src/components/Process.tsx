import React from 'react';
import { motion } from 'framer-motion';

const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Audit SEO Complet',
      description: 'Analyse détaillée de votre site, identification des priorités d\'optimisation et des actions correctives nécessaires.',
      icon: '📊',
    },
    {
      number: '02',
      title: 'Optimisations Techniques',
      description: 'Mise en œuvre des optimisations on-page : balises title, meta, Hn, structure des URLs et maillage interne.',
      icon: '🔧',
    },
    {
      number: '03',
      title: 'Optimisation Google Business',
      description: 'Vérification et optimisation de votre fiche Google Business Profile pour améliorer votre référencement local.',
      icon: '📍',
    },
    {
      number: '04',
      title: 'Stratégie de Contenu',
      description: 'Élaboration et mise en œuvre d\'une stratégie de contenu sur 6 mois basée sur la recherche de mots-clés.',
      icon: '📝',
    },
    {
      number: '05',
      title: 'Suivi & Rapport',
      description: 'Rapport d\'audit, recommandations détaillées et suivi des résultats pendant 3 mois avec analyses régulières.',
      icon: '📈',
    },
  ];

  return (
    <section id="processus" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Notre Processus
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une méthodologie éprouvée en 5 étapes pour maximiser vos résultats
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00AEEF] to-[#002D62] transform -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1 md:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-[#002D62] to-[#00AEEF] rounded-2xl p-8 shadow-xl"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-5xl">{step.icon}</div>
                      <div className="text-6xl font-bold text-white/20">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                <div className="hidden md:block w-12 h-12 bg-white border-4 border-[#00AEEF] rounded-full z-10 flex-shrink-0" />

                <div className="flex-1 md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
