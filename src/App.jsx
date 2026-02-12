import { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Login from './pages/Login';
import HeroTagline from './components/sections/HeroTagline';
import PlaylistIntro from './components/sections/PlaylistIntro';
import AboutMe from './components/sections/AboutMe';
import PersonalInfo from './components/sections/PersonalInfo';
import Resume from './components/sections/Resume';
import Projects from './components/sections/Projects';
import Connect from './components/sections/Connect';
import { LogOut, Moon, Sun } from 'lucide-react';
import './index.css';

// Content component with theme toggle
function PortfolioContent({ onLogout }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="w-full relative">
      {/* Fixed Action Buttons */}
      <div className="fixed top-8 right-8 z-50 flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center p-3 bg-[var(--card)] hover:bg-[var(--accent)] hover:text-white text-[var(--body)] rounded-lg shadow-lg transition-all group"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </button>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--card)] hover:bg-red-500 hover:text-white text-[var(--body)] rounded-lg shadow-lg transition-all group"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

      <HeroTagline />
      <PlaylistIntro />
      <AboutMe />
      <PersonalInfo />
      <Resume />
      <Projects />
      <Connect />
    </div>
  );
}

function App() {
  // Initialize state from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <ThemeProvider>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <PortfolioContent onLogout={handleLogout} />
      )}
    </ThemeProvider>
  );
}

export default App;
