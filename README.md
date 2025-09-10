# NutriTrack AI - Perplexity-Powered Calorie Tracker

An intelligent calorie tracking web app that uses Perplexity AI's vision capabilities to analyze food images and provide detailed nutritional information.

## Features

- 📸 **Smart Food Recognition**: Take photos or upload images of your meals
- 🧠 **Perplexity AI Integration**: Advanced food analysis using Perplexity's vision model
- 📊 **Macro Tracking**: Detailed breakdown of calories, protein, fats, and carbohydrates
- 📱 **Mobile-First Design**: Optimized for smartphone usage with camera integration
- 📈 **Daily Progress**: Visual tracking of your nutritional goals
- 🎨 **Beautiful UI**: Modern design with smooth animations and intuitive interface

## Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **AI Provider**: Perplexity AI (llama-3.1-sonar-large-128k-online)
- **Backend**: Supabase Edge Functions (for API integration)
- **Build Tool**: Vite
- **Icons**: Lucide React

## Setup Instructions

### 1. Clone and Install
```bash
npm install
```

### 2. Set up Supabase and Perplexity Integration
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from the Supabase dashboard
3. Set up your Perplexity API key in Supabase:
   - Go to your Supabase project dashboard
   - Navigate to Settings → Edge Functions
   - Add environment variable: `PERPLEXITY_API_KEY` = `your-perplexity-api-key`
4. Copy `.env.example` to `.env` and add your Supabase credentials
5. Deploy the edge function to Supabase (see deployment instructions below)

### 3. Run Development Server
```bash
npm run dev
```

## How It Works

1. **Image Capture**: Users can take photos using their device camera or upload existing images
2. **AI Analysis**: Images are sent securely to Perplexity AI's vision model via Supabase edge function
3. **Nutritional Extraction**: The AI identifies food items and estimates nutritional content
4. **Data Display**: Results are displayed with detailed macro breakdowns and daily tracking
5. **Progress Tracking**: Users can monitor their daily nutritional intake with visual progress indicators

## API Integration

The app uses Perplexity AI's `llama-3.1-sonar-large-128k-online` model through a secure Supabase edge function, which provides:
- Advanced image recognition capabilities
- Accurate food identification
- Nutritional estimation based on visual portion analysis
- Structured JSON responses for easy integration
- Secure API key management (not exposed to client-side code)

## Security Features

- **API Key Protection**: Perplexity API key is stored securely in Supabase environment variables
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Input Validation**: Server-side validation of image data
## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details