import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import DiseaseInfoPage from './pages/DiseaseInfoPage';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    // Check if dark mode is preferred
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);

    // Apply dark mode class
    if (prefersDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    // Check API connection
    const checkAPI = async () => {
      try {
        const response = await fetch('http://localhost:5000/health');
        if (response.ok) {
          setApiConnected(true);
        }
      } catch (error) {
        console.log('Backend API not available');
        setApiConnected(false);
      }
    };

    checkAPI();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <Router>
      <div className="relative min-h-screen overflow-x-hidden">
        {/* Background gradient elements */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10"></div>
        <div className="fixed bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px] -z-10"></div>

        {/* API Status Indicator */}
        {!apiConnected && (
          <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-semibold z-50">
            ⚠️ Backend offline. Chat features unavailable.
          </div>
        )}

        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage apiConnected={apiConnected} />} />
          <Route path="/diseases" element={<DiseaseInfoPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
