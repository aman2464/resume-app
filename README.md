###MERN Stack Dynamic Resume App
A responsive, professional portfolio application built with React and Bootstrap.

Overview
This project is a Dynamic Resume Web Application developed as part of a MERN
Stack Training program  It features a modular architecture using reusable
React components and dynamic data rendering 

Key Features
Dynamic Data Rendering: Profile information is managed centrally in a data
file, allowing for easy updates without changing component logic 
Reusable Components: Modular design with separate components for
Header, Profile, Skills, Experience, and Education 
Bootstrap UI: Fully responsive layout utilizing the Bootstrap grid system for
compatibility across devices 
Live Editing: Integrated state management for real-time updates to your
name and professional role directly from the UI.
Theme Switching: Toggle between Light and Dark modes for better
accessibility and user preference.
PDF Export: Built-in functionality to download the resume as a professionally
formatted PDF.

##Project Structure

resume-app/
├── public/
│ └── myphoto.jpg # Profile image for deployment
├── src/
│ ├── components/ # Reusable UI components
│ │ ├── Education.js
│ │ ├── Experience.js
│ │ ├── Header.js
│ │ ├── Profile.js
│ │ └── Skills.js
│ ├── data/
│ │ └── profileData.js # Central data model 
│ ├── App.js # Main application logic & state
│ └── index.js # Entry point & Bootstrap import 
└── package.json # Dependencies (React, Bootstrap)

Installation & Setup
1. Clone and Install

npx create-react-app resume-app
cd resume-app
npm install bootstrap

2. Run Locally

npm start

The application will be available at https://resume-app-three-bay.vercel.app



