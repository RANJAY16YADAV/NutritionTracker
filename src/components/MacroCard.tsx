import React from 'react';
import { MacroData } from '../types';

interface MacroCardProps {
  macros: MacroData;
  className?: string;
}

export const MacroCard: React.FC<MacroCardProps> = ({ macros, className = '' }) => {
  const macroItems = [
    { 
      label: 'Calories', 
      value: macros.calories, 
      unit: 'kcal', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-orange-500 to-red-500',
      border: 'border-orange-400',
      icon: '🔥'
    },
    { 
      label: 'Protein', 
      value: macros.protein, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-pink-500 to-rose-500',
      border: 'border-pink-400',
      icon: '💪'
    },
    { 
      label: 'Carbs', 
      value: macros.carbs, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-blue-500 to-indigo-500',
      border: 'border-blue-400',
      icon: '🌾'
    },
    { 
      label: 'Fats', 
      value: macros.fats, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-amber-500 to-yellow-500',
      border: 'border-amber-400',
      icon: '🥑'
    },
  ];

  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/50 transform hover:shadow-xl transition-all duration-300 ${className}`}>
      <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-lg">📊</span>
        Nutritional Breakdown
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {macroItems.map((item) => (
          <div key={item.label} className={`${item.bg} ${item.border} border-2 rounded-xl p-4 text-center transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl`}>
            <div className="text-xl mb-1">{item.icon}</div>
            <div className={`text-xl font-bold ${item.color} mb-1`}>
              {item.value}
              <span className="text-sm font-medium ml-1">{item.unit}</span>
            </div>
            <div className="text-xs font-medium text-white/90">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};