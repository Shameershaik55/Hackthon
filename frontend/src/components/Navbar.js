import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="container mx-auto px-6 py-6 flex items-center justify-between relative z-10">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 group cursor-pointer">
        <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Health<span className="text-primary">AI</span>
        </h2>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-10">
        <a href="#solutions" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
          Solutions
        </a>
        <a href="#awareness" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
          Awareness
        </a>
        <a href="#impact" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
          Global Impact
        </a>
        <a href="#about" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
          About
        </a>
      </nav>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-all dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Login Button */}
        <button className="hidden sm:flex items-center justify-center rounded-full bg-primary/10 text-primary px-6 py-2.5 text-sm font-bold hover:bg-primary/20 transition-all">
          Login
        </button>

        {/* Start Chat Button */}
        <Link
          to="/chat"
          className="flex items-center justify-center rounded-full bg-primary text-white px-6 py-2.5 text-sm font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:-translate-y-0.5"
        >
          Start Chat
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-lg md:hidden rounded-b-xl">
          <nav className="flex flex-col gap-4 p-6">
            <a href="#solutions" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary">
              Solutions
            </a>
            <a href="#awareness" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary">
              Awareness
            </a>
            <a href="#impact" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary">
              Global Impact
            </a>
            <a href="#about" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary">
              About
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
