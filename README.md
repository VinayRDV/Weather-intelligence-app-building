# Weather Intelligence App

A responsive, AI-assisted Weather Intelligence web application generated using **Google AI Studio App Build**, version-controlled on **GitHub**, and deployed live on **Cloudflare Pages**.

---

## 🌟 Overview

The Weather Intelligence App allows users to search for any city globally, fetching real-time meteorological data and 7-day forecasts from the public Open-Meteo APIs. It presents current weather metrics, daily forecast cards, interactive temperature charts, and smart planning recommendations.

---

## 🚀 Features

- **City Search & Geocoding**: Search for cities using the public Open-Meteo Geocoding API.
- **Current Weather**: View real-time temperature, weather condition codes, and wind speeds.
- **7-Day Forecast Cards**: Daily forecast breakdown including max/min temperatures and precipitation totals.
- **Interactive Charts**: Visual temperature trend graphs for the upcoming week.
- **Smart Recommendations**: Dynamic clothing and activity advice based on current weather conditions.
- **Error Handling**: Graceful error UI when an invalid city is searched or API requests fail.

---

## 🛠️ Tech Stack & APIs

- **Framework / Runtime**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Deployment Platform**: Cloudflare Pages
- **Public APIs Used**:
  - **Open-Meteo Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search`
  - **Open-Meteo Forecast API**: `https://api.open-meteo.com/v1/forecast`

---

## ⚙️ AI Studio to GitHub Sync Instructions

1. **App Generation**: Built inside **Google AI Studio App Build** using prompt-based engineering.
2. **Direct Synchronization**: Connected directly from Google AI Studio to GitHub using the **Sync to GitHub** integration.
3. **Repository Details**:
   - **Repository Name**: `VinayRDV/Weather-intelligence-app-building`
   - **Target Branch**: `main`

---

## ☁️ Cloudflare Pages Deployment Instructions

1. **Repository Connection**:
   - Log into the Cloudflare Dashboard -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
   - Select the GitHub repository `VinayRDV/Weather-intelligence-app-building`.
2. **Build Configuration**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
3. **Single-Page Application (SPA) Routing**:
   - Configured with a `_redirects` file containing `/* /index.html 200` to handle client-side routing on page refresh.

---

## 💻 Local Setup & Development

To run this project locally:

```bash
# 1. Clone the repository
git clone [https://github.com/VinayRDV/Weather-intelligence-app-building.git](https://github.com/VinayRDV/Weather-intelligence-app-building.git)

# 2. Navigate to project directory
cd Weather-intelligence-app-building

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev

# 5. Build for production
npm run build
