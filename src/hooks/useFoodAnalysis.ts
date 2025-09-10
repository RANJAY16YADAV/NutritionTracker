import { useState } from 'react';
import { FoodEntry, MacroData } from '../types';
import { supabase } from '../lib/supabase';

export const useFoodAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeFood = async (imageFile: File): Promise<FoodEntry | null> => {
    setIsAnalyzing(true);
    setError(null);

    try {
      // Convert image to base64
      const base64Image = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(imageFile);
      });

      // Create object URL for display
      const imageUrl = URL.createObjectURL(imageFile);

      // Get the Supabase URL from environment
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      if (!supabaseUrl) {
        throw new Error('Supabase URL not configured');
      }

      // Call Perplexity API through Supabase edge function
      const response = await fetch(`${supabaseUrl}/functions/v1/analyze-food`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          image: base64Image,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to analyze food');
      }

      const analysisResult = await response.json();
      
      if (analysisResult.error) {
        throw new Error(analysisResult.error);
      }


      const entry: FoodEntry = {
        id: Date.now().toString(),
        imageUrl,
        description: analysisResult.description,
        macros: analysisResult.macros,
        timestamp: new Date(),
      };

      return entry;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze food with Perplexity AI. Please try again.');
      console.error('Food analysis error:', err);
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return { analyzeFood, isAnalyzing, error };
};