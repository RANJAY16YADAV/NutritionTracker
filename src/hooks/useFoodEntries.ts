import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { FoodEntry } from '../types';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const useFoodEntries = (selectedDate: Date) => {
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const dateStr = format(selectedDate, 'yyyy-MM-dd');

  // Load entries for the selected date
  useEffect(() => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }

    loadEntries();
  }, [user, dateStr]);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('food_entries')
        .select('*')
        .eq('user_id', user?.id)
        .eq('date', dateStr)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedEntries: FoodEntry[] = (data || []).map(entry => ({
        id: entry.id,
        user_id: entry.user_id,
        imageUrl: entry.image_url,
        description: entry.description,
        macros: entry.macros,
        timestamp: new Date(entry.created_at),
        date: entry.date,
      }));

      setEntries(formattedEntries);
    } catch (error) {
      console.error('Error loading entries:', error);
      setEntries([]);
    } finally {
      setLoading(false);
    }
  };

  const addEntry = async (entry: FoodEntry) => {
    try {
      const { data, error } = await supabase
        .from('food_entries')
        .insert({
          user_id: user?.id,
          image_url: entry.imageUrl,
          description: entry.description,
          macros: entry.macros,
          date: entry.date,
        })
        .select()
        .single();

      if (error) throw error;

      const newEntry: FoodEntry = {
        id: data.id,
        user_id: data.user_id,
        imageUrl: data.image_url,
        description: data.description,
        macros: data.macros,
        timestamp: new Date(data.created_at),
        date: data.date,
      };

      setEntries(prev => [newEntry, ...prev]);
    } catch (error) {
      console.error('Error adding entry:', error);
      throw error;
    }
  };

  const deleteEntry = async (id: string) => {
    try {
      const { error } = await supabase
        .from('food_entries')
        .delete()
        .eq('id', id)
        .eq('user_id', user?.id);

      if (error) throw error;

      setEntries(prev => prev.filter(entry => entry.id !== id));
    } catch (error) {
      console.error('Error deleting entry:', error);
      throw error;
    }
  };

  return { entries, addEntry, deleteEntry, loading };
};