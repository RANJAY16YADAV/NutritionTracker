import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { FoodEntry, DailyTotals } from './types';
import { CameraCapture } from './components/CameraCapture';
import { FoodEntryCard } from './components/FoodEntryCard';
import { DailySummary } from './components/DailySummary';
import { Calendar } from './components/Calendar';
import { AuthForm } from './components/AuthForm';
import { Header } from './components/Header';
import { useFoodAnalysis } from './hooks/useFoodAnalysis';
import { useFoodEntries } from './hooks/useFoodEntries';
import { useAuth } from './contexts/AuthContext';
import { Utensils, Calendar as CalendarIcon, User, X } from 'lucide-react';

function App() {
  const { user, loading: authLoading } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [guestEntries, setGuestEntries] = useState<FoodEntry[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [dailyTotals, setDailyTotals] = useState<DailyTotals>({
    calories: 0,
    protein: 0,
    fats: 0,
    carbs: 0,
  });

  const { analyzeFood, isAnalyzing, error } = useFoodAnalysis();
  const { entries: userEntries, addEntry: addUserEntry, deleteEntry: deleteUserEntry, loading: entriesLoading } = useFoodEntries(selectedDate);

  // Preload background images
  useEffect(() => {
    const imageUrls = [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
      'https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    ];

    let loadedCount = 0;
    const totalImages = imageUrls.length;

    imageUrls.forEach(url => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      img.src = url;
    });

    // Fallback timeout to show images even if some fail to load
    const timeout = setTimeout(() => {
      setImagesLoaded(true);
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  // Use user entries if logged in, otherwise use guest entries
  const entries = user ? userEntries : guestEntries.filter(entry => entry.date === format(selectedDate, 'yyyy-MM-dd'));

  // Calculate daily totals whenever entries change
  useEffect(() => {
    const totals = entries.reduce(
      (acc, entry) => ({
        calories: acc.calories + entry.macros.calories,
        protein: acc.protein + entry.macros.protein,
        fats: acc.fats + entry.macros.fats,
        carbs: acc.carbs + entry.macros.carbs,
      }),
      { calories: 0, protein: 0, fats: 0, carbs: 0 }
    );
    setDailyTotals(totals);
  }, [entries]);

  const handleImageCapture = async (file: File) => {
    const newEntry = await analyzeFood(file);
    if (newEntry) {
      // Add the selected date to the entry
      const entryWithDate = {
        ...newEntry,
        date: format(selectedDate, 'yyyy-MM-dd'),
      };
      
      if (user) {
        // Save to database if user is logged in
        await addUserEntry(entryWithDate);
      } else {
        // Store locally for guest users
        setGuestEntries(prev => [entryWithDate, ...prev]);
      }
    }
  };

  const handleDeleteEntry = async (id: string) => {
    if (user) {
      await deleteUserEntry(id);
    } else {
      setGuestEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };

  const selectedDateStr = format(selectedDate, 'EEEE, MMMM d, yyyy');
  const isToday = format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  // Show loading screen while checking authentication
  if (authLoading || !imagesLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-teal-500 to-green-600 flex items-center justify-center">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl animate-pulse-glow border border-white/30">
            <Utensils className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">NutriTrack AI</h1>
            <p className="text-white/90 text-sm mb-4">Powered by Perplexity AI</p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>

        {/* Daily Summary - Now appears after meals */}
        {entries.length > 0 && (
          <div className="animate-slide-up">
            <DailySummary totals={dailyTotals} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Food Background */}
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${imagesLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Primary Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-float"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2)',
          }}
        />
        
        {/* Secondary Background Images for Depth */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-1/2 bg-cover bg-center opacity-5 rounded-bl-[120px] animate-float"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2)',
            animationDelay: '0.5s'
          }}
        />
        
        <div 
          className="absolute bottom-0 left-0 w-2/3 h-1/2 bg-cover bg-center opacity-5 rounded-tr-[100px] animate-float"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2)',
            animationDelay: '1s'
          }}
        />
        
        {/* Enhanced Vibrant Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 via-teal-500/25 to-green-500/10 animate-gradient"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/20 via-yellow-400/15 to-red-400/20 animate-color-wave"></div>
        <div className="absolute inset-0 bg-gradient-to-bl from-blue-400/25 via-purple-400/20 to-pink-400/25 animate-rainbow-pulse"></div>
        
        {/* Dynamic Animated Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/15 to-purple-500/20 animate-gradient"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-lime-400/15 via-cyan-400/10 to-violet-500/15 animate-shimmer"></div>
        
        {/* Enhanced Readability Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-emerald-50/20 to-blue-50/25 backdrop-blur-[.0px]"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
      {/* Header */}
      <Header 
        user={user}
        selectedDate={selectedDate}
        onCalendarToggle={() => setShowCalendar(!showCalendar)}
        onAuthToggle={() => setShowAuthForm(!showAuthForm)}
        showCalendar={showCalendar}
      />

      {/* Auth Form Modal */}
      {showAuthForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="relative max-w-md w-full animate-slide-up">
            <button
              onClick={() => setShowAuthForm(false)}
              className="absolute -top-4 -right-4 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 z-10"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <AuthForm 
              onSuccess={() => setShowAuthForm(false)} 
              onClose={() => setShowAuthForm(false)}
            />
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Guest User Notice */}
        {!user && (
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl p-4 animate-slide-up shadow-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <User className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-emerald-900 mb-1">🎉 Welcome to NutriTrack AI!</h3>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  You can use all features without signing up! Your data will be stored locally. 
                  <button 
                    onClick={() => setShowAuthForm(true)}
                    className="text-emerald-800 font-medium hover:underline ml-1"
                  >
                    Sign up to sync across devices!
                  </button>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Calendar */}
        {showCalendar && user && (
          <div className="animate-slide-up">
            <Calendar 
              entries={entries}
              selectedDate={selectedDate}
              onDateSelect={(date) => {
                setSelectedDate(date);
                setShowCalendar(false);
              }}
            />
          </div>
        )}

        {/* Date Header */}
        <div className="text-center animate-fade-in">
          <h2 className="text-lg font-semibold text-gray-900">
            {isToday ? 'Today' : selectedDateStr}
          </h2>
          {!isToday && user && (
            <button
              onClick={() => setSelectedDate(new Date())}
              className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              Go to today
            </button>
          )}
        </div>

        {/* Daily Summary */}
        {entries.length > 0 && (
          <div className="animate-slide-up">
            <DailySummary totals={dailyTotals} />
          </div>
        )}

        {/* Camera Capture */}
        <div className="space-y-4 animate-fade-in">
          <CameraCapture onImageCapture={handleImageCapture} isAnalyzing={isAnalyzing} />
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 animate-shake">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Food Entries */}
        {(user && entriesLoading) ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl p-4 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : entries.length > 0 ? (
          <div className="space-y-4 animate-slide-up">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                {isToday ? "Today's Meals" : "Meals"}
              </h3>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>
            
            <div className="space-y-4">
              {entries.map((entry) => (
                <FoodEntryCard
                  key={entry.id}
                  entry={entry}
                  onDelete={handleDeleteEntry}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 space-y-4 animate-fade-in">
            <div className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl w-20 h-20 mx-auto flex items-center justify-center shadow-inner">
              <Utensils className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {isToday ? 'Start tracking today' : 'No meals recorded'}
              </h3>
              <p className="text-gray-500 text-sm max-w-xs mx-auto leading-relaxed">
                {isToday 
                  ? 'Capture or upload a photo of your food and let AI analyze the nutrition content'
                  : user 
                    ? `No meals were recorded on ${format(selectedDate, 'MMM d, yyyy')}`
                    : 'Capture a photo to analyze nutrition content instantly'
                }
              </p>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

export default App;