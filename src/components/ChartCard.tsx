import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ChartCardProps {
  title: string;
  data: number[];
  labels: string[];
  color?: string;
  delay?: number;
  type?: 'line' | 'bar';
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  data,
  labels,
  color = '#2E7D32',
  delay = 0,
  type = 'line',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawChart = () => {
      const container = canvas.parentElement;
      if (!container) return;

      const containerWidth = container.clientWidth || 400;
      const aspectRatio = 2;
      const canvasWidth = containerWidth;
      const canvasHeight = canvasWidth / aspectRatio;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const maxValue = Math.max(...data, 1);
      const padding = 40;
      const chartWidth = canvas.width - padding * 2;
      const chartHeight = canvas.height - padding * 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (type === 'line') {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();

        data.forEach((value, index) => {
          const x = padding + (index / (data.length - 1)) * chartWidth;
          const y = padding + chartHeight - (value / maxValue) * chartHeight;

          if (index === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });

        ctx.stroke();

        data.forEach((value, index) => {
          const x = padding + (index / (data.length - 1)) * chartWidth;
          const y = padding + chartHeight - (value / maxValue) * chartHeight;

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        const barWidth = chartWidth / data.length;
        data.forEach((value, index) => {
          const x = padding + index * barWidth;
          const barHeight = (value / maxValue) * chartHeight;
          const y = padding + chartHeight - barHeight;

          const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, color + '80');

          ctx.fillStyle = gradient;
          ctx.fillRect(x + barWidth * 0.1, y, barWidth * 0.8, barHeight);
        });
      }

      ctx.fillStyle = '#666';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      labels.forEach((label, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        ctx.fillText(label, x, canvas.height - 10);
      });
    };

    drawChart();

    const handleResize = () => {
      drawChart();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [data, labels, color, type]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <h3 className="text-lg font-bold text-[#002D62] mb-4">{title}</h3>
      <div className="relative w-full">
        <canvas
          ref={canvasRef}
          className="w-full h-auto"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </div>
    </motion.div>
  );
};

export default ChartCard;
