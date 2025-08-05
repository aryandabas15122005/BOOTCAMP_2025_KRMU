import React, { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState('light');
  const [currentTime, setCurrentTime] = useState('');
  const [currentDay, setCurrentDay] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
      setCurrentDay(now.toLocaleDateString('en-US', { weekday: 'long' }));
    };

    updateDateTime();

    const intervalId = setInterval(updateDateTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const bgColor = theme === 'light' ? 'bg-white' : 'bg-black';
  const textColor = theme === 'light' ? 'text-gray-900' : 'text-white';
  const cardBgColor = theme === 'light' ? 'bg-gray-50' : 'bg-gray-900';
  const buttonBgColor = theme === 'light' ? 'bg-gray-200 hover:bg-gray-300' : 'bg-gray-700 hover:bg-gray-600';
  const buttonTextColor = theme === 'light' ? 'text-gray-800' : 'text-white';

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${bgColor} ${textColor}`}>
      <div className={`w-full max-w-md p-8 rounded-lg ${cardBgColor} transition-colors duration-300`}>
        <h1 className="text-3xl font-bold text-center mb-6">
          Theme Switcher
        </h1>

        <div className="flex justify-center mb-8">
          <button
            onClick={toggleTheme}
            className={`px-5 py-2 rounded-md font-semibold transition-colors duration-200 ${buttonBgColor} ${buttonTextColor} focus:outline-none focus:ring-2 focus:ring-opacity-75 ${theme === 'light' ? 'focus:ring-gray-400' : 'focus:ring-gray-500'}`}
          >
            {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          </button>
        </div>

        <div className="text-center">
          <p className="text-5xl font-semibold mb-3">
            {currentTime}
          </p>
          <p className="text-2xl font-normal">
            {currentDay}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
