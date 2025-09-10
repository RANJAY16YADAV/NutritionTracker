import React from 'react';
import { FoodEntry } from '../types';
import { MacroCard } from './MacroCard';
import { Clock, Trash2 } from 'lucide-react';

interface FoodEntryCardProps {
  entry: FoodEntry;
  onDelete: (id: string) => void;
}

export const FoodEntryCard: React.FC<FoodEntryCardProps> = ({ entry, onDelete }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-gradient-to-br from-white/95 via-emerald-50/30 to-blue-50/30 backdrop-blur-lg rounded-2xl shadow-xl border border-white/60 overflow-hidden transform hover:scale-[1.02] hover:shadow-2xl transition-all duration-300">
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            {formatTime(entry.timestamp)}
          </div>
          <button
            onClick={() => onDelete(entry.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200 transform hover:scale-110 hover:shadow-md"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex gap-4">
          <div className="w-20 h-20 flex-shrink-0">
            <img
              src={entry.imageUrl}
              alt="Food"
              className="w-full h-full object-cover rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800 leading-relaxed mb-3 font-medium">
              {entry.description}
            </p>
          </div>
        </div>
      </div>
      
      <div className="px-4 pb-4">
        <MacroCard macros={entry.macros} />
      </div>
    </div>
  );
};