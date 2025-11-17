import React from 'react';
import { motion } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  color?: string;
  delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  color = '#2E7D32',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-[#002D62] mt-2">{value}</h3>
        </div>
        {icon && (
          <motion.div
            className="p-3 rounded-lg"
            style={{ backgroundColor: `${color}20` }}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ color }}>{icon}</div>
          </motion.div>
        )}
      </div>
      {change !== undefined && (
        <div className="flex items-center mt-4">
          <motion.span
            className={`text-sm font-semibold ${
              change >= 0 ? 'text-[#2E7D32]' : 'text-red-500'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          </motion.span>
          <span className="text-gray-500 text-sm ml-2">vs mois dernier</span>
        </div>
      )}
    </motion.div>
  );
};

export default MetricCard;
