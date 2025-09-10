import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { FoodEntry } from '../types';

interface CalendarProps {
  entries: FoodEntry[];
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ entries, selectedDate, onDateSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const getEntriesForDate = (date: Date) => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate.toDateString() === date.toDateString();
    });
  };

  const getTotalCaloriesForDate = (date: Date) => {
    const dayEntries = getEntriesForDate(date);
    return dayEntries.reduce((total, entry) => total + (entry.macros.calories || 0), 0);
  };

  const getCalorieColorClass = (calories: number) => {
    if (calories === 0) return '';
    if (calories < 800) return 'bg-yellow-100 border-yellow-300 text-yellow-800';
    if (calories < 1500) return 'bg-green-100 border-green-300 text-green-800';
    if (calories < 2200) return 'bg-blue-100 border-blue-300 text-blue-800';
    return 'bg-red-100 border-red-300 text-red-800';
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="bg-gradient-to-br from-white via-emerald-50/30 to-blue-50/30 backdrop-blur-xl rounded-2xl shadow-xl p-6 animate-slide-up border border-white/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <CalendarIcon className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h2>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => {
          if (!date) {
            return <div key={index} className="h-12"></div>;
          }

          const dayEntries = getEntriesForDate(date);
          const totalCalories = getTotalCaloriesForDate(date);
          const hasEntries = dayEntries.length > 0;
          const colorClass = getCalorieColorClass(totalCalories);

          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateSelect(date)}
              className={`
                h-12 rounded-lg text-sm font-medium transition-all duration-200 relative
                hover:scale-110 hover:shadow-lg transform
                ${isSelected(date) 
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg scale-105' 
                  : isToday(date)
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                  : hasEntries
                  ? `border-2 ${colorClass}`
                  : 'hover:bg-gray-100 text-gray-700'
                }
              `}
            >
              <span className="relative z-10">{date.getDate()}</span>
              {hasEntries && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-green-400 to-emerald-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse-glow">
                  {dayEntries.length}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
          <span className="text-gray-600">Today</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-yellow-200 border border-yellow-300 rounded-full"></div>
          <span className="text-gray-600">Low calories</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-200 border border-green-300 rounded-full"></div>
          <span className="text-gray-600">Moderate</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-red-200 border border-red-300 rounded-full"></div>
          <span className="text-gray-600">High calories</span>
        </div>
      </div>
    </div>
  );
};