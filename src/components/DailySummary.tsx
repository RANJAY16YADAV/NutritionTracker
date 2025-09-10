import React from 'react';
import { DailyTotals } from '../types';
import { TrendingUp } from 'lucide-react';

interface DailySummaryProps {
  totals: DailyTotals;
}

export const DailySummary: React.FC<DailySummaryProps> = ({ totals }) => {
  const summaryItems = [
    { 
      label: 'Calories', 
      value: totals.calories, 
      target: 2000, 
      unit: 'kcal', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-orange-500 to-red-500',
      progressBg: 'bg-orange-300',
      icon: '🔥'
    },
    { 
      label: 'Protein', 
      value: totals.protein, 
      target: 150, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-pink-500 to-rose-500',
      progressBg: 'bg-pink-300',
      icon: '💪'
    },
    { 
      label: 'Carbs', 
      value: totals.carbs, 
      target: 250, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-blue-500 to-indigo-500',
      progressBg: 'bg-blue-300',
      icon: '🌾'
    },
    { 
      label: 'Fats', 
      value: totals.fats, 
      target: 65, 
      unit: 'g', 
      color: 'text-white', 
      bg: 'bg-gradient-to-br from-amber-500 to-yellow-500',
      progressBg: 'bg-amber-300',
      icon: '🥑'
    },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl border border-emerald-500/50">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-white/20 rounded-lg">
          <TrendingUp className="w-5 h-5 animate-bounce" />
        </div>
        <h2 className="text-xl font-bold">Daily Progress</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {summaryItems.map((item) => {
          const percentage = Math.min((item.value / item.target) * 100, 100);
          
          return (
            <div key={item.label} className={`${item.bg} rounded-xl p-4 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-white/30`}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <span className="text-xs text-white/90 font-medium">{Math.round(percentage)}%</span>
              </div>
              
              <div className="mb-2">
                <div className={`text-2xl font-bold ${item.color}`}>
                  {item.value}{item.unit}
                </div>
                <div className="text-xs text-white/80">
                  / {item.target}{item.unit}
                </div>
              </div>
              
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div
                  className={`${item.progressBg} h-2 rounded-full transition-all duration-1000 ease-out shadow-sm`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};