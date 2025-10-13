SmartFarm Advisor

SmartFarm Advisor is an AI-powered agricultural decision-support platform that helps farmers choose the most profitable and sustainable crops for their land.
It combines soil, weather, and environmental data with Gemini AI and machine learning to deliver accurate, data-driven crop recommendations.

Overview

SmartFarm Advisor provides two modes of operation:

Normal Mode – Uses basic inputs such as State, District, Crop, and Farm Size to generate a traditional report with predicted yield, cost, and profit.

SmartMatch (Advance) Mode – Uses advanced soil and environmental parameters such as NPK levels, Temperature, Humidity, Soil pH, and Rainfall to provide highly accurate AI-based recommendations.
The system integrates Gemini AI and a local NPK crop database to suggest crops that best fit the user’s field conditions.

Key Features

AI-Based Crop Recommendations

Uses Gemini API to generate crop recommendations from soil and climate data.

Falls back to local data for reliability when offline.

SmartMatch Crop Finder

Compares user input values with data in crops_npk_profiles.json.

Highlights crops that closely match the entered NPK, temperature, humidity, and rainfall values.

Visual Analysis Dashboard

Interactive charts show yield, cost, and profit trends.

A compact Profit-to-Input Ratio chart displays the economic efficiency of each crop.

Comprehensive Crop Reports

Detailed crop-specific reports include yield, cost, and revenue estimates.

Displays ideal growing conditions such as NPK, soil pH, rainfall, and temperature.

Generates clear insights into why a crop fits the selected conditions.

PDF Export

Generates and exports a complete report with graphs and tables for offline use.

Responsive and Animated Interface

Green-themed, smooth, and responsive layout suitable for both desktop and mobile devices.

How It Works

The user enters inputs:

In Normal mode: Location and farm details.

In Advance mode: Soil and climate data (NPK, pH, rainfall, etc.).

The system sends the input to the Gemini API (gemini-2.0-flash model) via a backend proxy.

A machine learning model estimates costs for fertilizer, pesticide, irrigation, and labor.

The recommendation engine:

Combines AI-generated data with the local crops_npk_profiles.json file.

Ranks and displays crops based on fit score and profitability.

The visualization dashboard:

Displays yield, cost, profit trends, and ratio analysis charts.

Installation and Setup

Clone the repository:

git clone https://github.com/yourusername/smartfarm-advisor.git
cd smartfarm-advisor


Install dependencies:

npm install


Setup backend:

cd backend
npm install express node-fetch dotenv cors


Create a .env file in the backend directory:

GEMINI_API_KEY=YOUR_GEMINI_API_KEY


Run the backend server:

node server.js


Start the frontend:

npm run dev

Technologies Used

Frontend: React, Vite, Recharts, Tailwind CSS
Backend: Node.js, Express, Fetch API
AI/ML: Gemini API (Google Generative Language)
Visualization: Recharts
Data: JSON datasets (Crops, Market Prices, Weather, NPK Profiles)

Recommendation Logic

The user provides soil and environmental data.

The system compares the values with the ideal ranges in crops_npk_profiles.json.

Crops matching the user inputs most closely are identified as SmartMatch crops.

Gemini API refines these results for better accuracy.

Final output merges AI predictions and local data for strong and reliable recommendations.

Sorting Options

Users can sort recommended crops by:

Profit

Yield

NPK Fit (similarity to entered NPK and environmental conditions)

Each sort option can be toggled to display in ascending or descending order.

Visual Analysis

The analysis dashboard includes:

Yield vs. Cost Bar Chart

Profit Trend Line Chart

Profit-to-Input Ratio Chart

These visualizations help farmers quickly understand economic performance and agricultural efficiency.

License

This project is open source under the MIT License.

Acknowledgements

Google Gemini API

OpenRouter

Recharts

Vite and React

SmartFarm Advisor empowers farmers through intelligent, data-driven insights to achieve sustainable and profitable agriculture.