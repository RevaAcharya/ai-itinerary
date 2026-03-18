<div align="center">
  <h1>🗺️ AI Travel Planner</h1>
  <p>A high-end, intelligent Next.js web application for generating beautifully curated travel itineraries using Google's Gemini API.</p>
</div>

---

## ✨ Features
- **🤖 Powered by Gemini**: Generates comprehensive, day-by-day travel itineraries customized by destination and duration.
- **🗺️ Interactive Map Previews**: Automatically plots out your daily driving routes right inside the UI using the `@react-google-maps/api`.
- **🧭 One-Click Navigation**: Every activity features a "Start Navigation" button utilizing the Google Maps URL scheme to instantly launch navigation natively on your mobile device or in a new tab.
- **✨ Premium UI/UX**: Built with Framer Motion and Tailwind CSS, featuring subtle micro-animations, glassmorphism components, and a custom vertical timeline.
- **🛡️ Robust Type Safety**: Leverages Zod for strict JSON schema validation, automatically rescuing and retrying if the AI hallucinates malformed responses.

## 🛠️ Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS & Vanilla CSS Variables
- **Animations**: Framer Motion
- **State Management**: Zustand
- **AI Integration**: Google Gemini (`gemini-2.5-flash`)
- **Mapping**: Google Maps JavaScript API (Directions & Places)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/RevaAcharya/ai-itinerary.git
cd ai-itinerary
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Environment Variables
Create a `.env.local` file in the root directory and add the following keys:
```env
# Required for generating itineraries
GEMINI_API_KEY=your_gemini_api_key_here

# Required for rendering map previews and routes
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```
*(Make sure your Google Maps API Key has the Maps JavaScript API, Directions API, and Places API enabled in your Google Cloud Console, along with an active billing account).*

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🤝 Note on Deployment
When deploying to platforms like Vercel or Netlify, simply add the environment variables defined in `.env.local` to your platform's environment settings.
