import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';

const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Performance globale',
      value: '87%',
      change: 12,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      color: '#2E7D32',
    },
    {
      title: 'Temps de traitement',
      value: '2.3s',
      change: -8,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: '#002D62',
    },
    {
      title: 'Taux de disponibilité',
      value: '99.8%',
      change: 0.2,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: '#2E7D32',
    },
    {
      title: 'Requêtes traitées',
      value: '12.4K',
      change: 15,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: '#002D62',
    },
  ];

  const performanceData = [65, 72, 78, 82, 85, 87, 89];
  const performanceLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const diagnosticData = [
    { label: 'Base de données', score: 85, status: 'excellent' },
    { label: 'API REST', score: 78, status: 'bon' },
    { label: 'Cache', score: 92, status: 'excellent' },
    { label: 'Sécurité', score: 88, status: 'excellent' },
    { label: 'Monitoring', score: 65, status: 'moyen' },
  ];

  const ameliorations = [
    {
      id: 1,
      titre: 'Optimisation du cache',
      description: 'Mise en place d\'un système de cache distribué pour améliorer les performances',
      impact: 'Élevé',
      priorite: 'Haute',
      statut: 'En cours',
    },
    {
      id: 2,
      titre: 'Amélioration du monitoring',
      description: 'Intégration d\'outils de monitoring en temps réel pour un meilleur suivi',
      impact: 'Moyen',
      priorite: 'Moyenne',
      statut: 'Planifié',
    },
    {
      id: 3,
      titre: 'Sécurisation des APIs',
      description: 'Renforcement de la sécurité avec authentification OAuth 2.0',
      impact: 'Élevé',
      priorite: 'Haute',
      statut: 'Planifié',
    },
  ];

  const planningItems = [
    { jour: 1, tache: 'Analyse initiale et collecte de données', statut: 'terminé' },
    { jour: 5, tache: 'Identification des points d\'amélioration', statut: 'terminé' },
    { jour: 10, tache: 'Validation des propositions', statut: 'en cours' },
    { jour: 15, tache: 'Mise en œuvre des améliorations prioritaires', statut: 'planifié' },
    { jour: 20, tache: 'Tests et validation', statut: 'planifié' },
    { jour: 25, tache: 'Déploiement en production', statut: 'planifié' },
    { jour: 30, tache: 'Rapport final et documentation', statut: 'planifié' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="pt-20 md:pt-24">
        <section id="dashboard" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
              Tableau de bord EPR
            </h1>
            <p className="text-gray-600 text-lg">
              Suivi en temps réel des performances et de l'état de l'environnement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric.title}
                value={metric.value}
                change={metric.change}
                icon={metric.icon}
                color={metric.color}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            <ChartCard
              title="Évolution des performances"
              data={performanceData}
              labels={performanceLabels}
              color="#2E7D32"
              type="line"
            />
            <ChartCard
              title="Volume de transactions"
              data={[120, 145, 132, 168, 189, 175, 195]}
              labels={performanceLabels}
              color="#002D62"
              type="bar"
              delay={0.2}
            />
          </div>
        </section>

        <section id="diagnostic" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">
              Diagnostic de l'état actuel
            </h2>
            <p className="text-gray-600">
              Analyse détaillée des différents composants de l'EPR
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnosticData.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#002D62]">{item.label}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'excellent' ? 'bg-green-100 text-green-800' :
                    item.status === 'bon' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#2E7D32] to-[#4CAF50]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
                <p className="text-right text-sm text-gray-600 mt-2">{item.score}%</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="ameliorations" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">
              Propositions d'amélioration
            </h2>
            <p className="text-gray-600">
              Actions recommandées pour optimiser les performances de l'EPR
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ameliorations.map((amelioration, index) => (
              <motion.div
                key={amelioration.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#002D62]">{amelioration.titre}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    amelioration.statut === 'En cours' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {amelioration.statut}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{amelioration.description}</p>
                <div className="flex items-center space-x-4 text-sm">
                  <div>
                    <span className="text-gray-500">Impact:</span>
                    <span className={`ml-2 font-semibold ${
                      amelioration.impact === 'Élevé' ? 'text-red-600' : 'text-yellow-600'
                    }`}>
                      {amelioration.impact}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Priorité:</span>
                    <span className={`ml-2 font-semibold ${
                      amelioration.priorite === 'Haute' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {amelioration.priorite}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="planning" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">
              Planning de mise en œuvre
            </h2>
            <p className="text-gray-600">
              Calendrier détaillé sur 30 jours pour la réalisation des améliorations
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {planningItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4 p-6 bg-gradient-to-r from-white to-gray-50 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                    item.statut === 'terminé' ? 'bg-[#2E7D32]' :
                    item.statut === 'en cours' ? 'bg-[#002D62]' :
                    'bg-gray-400'
                  }`}>
                    {item.jour}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-[#002D62]">Jour {item.jour}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.statut === 'terminé' ? 'bg-green-100 text-green-800' :
                        item.statut === 'en cours' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.statut}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.tache}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
