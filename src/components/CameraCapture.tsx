import React, { useRef, useState } from 'react';
import { Camera, Upload, X } from 'lucide-react';

interface CameraCaptureProps {
  onImageCapture: (file: File) => void;
  isAnalyzing: boolean;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onImageCapture, isAnalyzing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      onImageCapture(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-emerald-400 bg-gradient-to-br from-emerald-100 to-blue-100 scale-105 shadow-xl'
            : 'border-emerald-300/60 hover:border-emerald-400 hover:bg-gradient-to-br hover:from-emerald-50/50 hover:to-blue-50/50 bg-white/80 backdrop-blur-sm'
        } ${isAnalyzing ? 'opacity-50 pointer-events-none' : 'transform hover:scale-[1.02]'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="p-6 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full shadow-xl transform hover:scale-110 transition-all duration-300 animate-pulse-glow">
              <Camera className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {isAnalyzing ? '🤖 Analyzing with Perplexity AI...' : '📸 Capture your meal'}
            </h3>
            <p className="text-sm text-gray-600">
              {isAnalyzing ? 'AI is identifying your food and calculating nutrition...' : 'Take a photo and let Perplexity AI analyze the nutrition instantly'}
            </p>
          </div>

          {!isAnalyzing && (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl font-medium"
              >
                <Camera className="w-5 h-5" />
                Take Photo
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl font-medium"
              >
                <Upload className="w-5 h-5" />
                Upload Image
              </button>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex justify-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-emerald-200 border-t-emerald-600"></div>
              </div>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSelect(file);
          }}
        />
      </div>
    </div>
  );
};