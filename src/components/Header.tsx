import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Utensils, Calendar, LogOut, User, UserPlus } from 'lucide-react';
import { format } from 'date-fns';

interface HeaderProps {
  user: any;
  selectedDate: Date;
  onCalendarToggle: () => void;
  onAuthToggle: () => void;
  showCalendar: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  user, 
  selectedDate, 
  onCalendarToggle, 
  onAuthToggle, 
  showCalendar 
}) => {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="bg-gradient-to-r from-white/90 via-emerald-50/85 to-blue-50/90 backdrop-blur-xl shadow-lg border-b border-emerald-200/50 sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3 animate-fade-in">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg transform hover:scale-105 transition-transform">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-700 bg-clip-text text-transparent">
                NutriTrack AI
              </h1>
              <p className="text-xs text-gray-500">Smart nutrition tracking</p>
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2">
            {/* Calendar Toggle - Only show for logged in users */}
            {user && (
              <button
                onClick={onCalendarToggle}
                className={`
                  p-2 rounded-lg transition-all duration-200 transform hover:scale-105
                  ${showCalendar 
                    ? 'bg-emerald-100 text-emerald-600 shadow-inner' 
                    : 'hover:bg-gray-100 text-gray-600'
                  }
                `}
              >
                <Calendar className="w-5 h-5" />
              </button>
            )}

            {/* User Menu or Sign In Button */}
            {user ? (
              <div className="relative group">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 transform hover:scale-105">
                  <User className="w-5 h-5 text-gray-600" />
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-4 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user?.email}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Signed in</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={onAuthToggle}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm font-medium"
              >
                <UserPlus className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>

        {/* Selected Date Display */}
        <div className="mt-3 text-center animate-slide-in-right">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
            <Calendar className="w-4 h-4" />
            {format(selectedDate, 'MMM d, yyyy')}
            {!user && <span className="text-xs opacity-75">(Guest Mode)</span>}
          </div>
        </div>
      </div>
    </div>
  );
};