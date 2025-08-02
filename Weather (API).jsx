import { useState } from 'react';

// Main App component
const App = () => {
  // State variables for managing the city, weather data, loading status, and errors
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // This function fetches the weather data from a public API.
  const fetchWeather = async (cityName) => {
    if (!cityName) {
      setError('Please enter a city name.');
      return;
    }
    
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      // Step 1: Get city coordinates (latitude and longitude) from a geocoding service.
      const geoUrl = `https://nominatim.openstreetmap.org/search?city=${cityName}&format=json&limit=1`;
      const geoResponse = await fetch(geoUrl);
      if (!geoResponse.ok) {
        throw new Error('Failed to fetch city coordinates.');
      }
      const geoData = await geoResponse.json();

      if (geoData.length === 0) {
        throw new Error('City not found. Please try a different name.');
      }

      const { lat, lon } = geoData[0];

      // Step 2: Use the coordinates to fetch the weather data.
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&forecast_days=1`;
      const weatherResponse = await fetch(weatherUrl);
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather data.');
      }
      const data = await weatherResponse.json();

      // Set the weather data state with the retrieved information.
      setWeatherData({
        city: geoData[0].display_name,
        temperature: data.current_weather.temperature,
        windspeed: data.current_weather.windspeed,
        weathercode: data.current_weather.weathercode,
      });

    } catch (err) {
      // Catch any errors and update the error state.
      setError(err.message);
    } finally {
      // This runs after the try/catch block, resetting the loading state.
      setLoading(false);
    }
  };

  // This function maps the weather code to a simple description.
  const getWeatherDescription = (code) => {
    const descriptions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      51: 'Light Drizzle',
      53: 'Moderate Drizzle',
      61: 'Slight Rain',
      63: 'Moderate Rain',
      80: 'Slight Rain Showers',
      95: 'Thunderstorm',
    };
    return descriptions[code] || 'Unknown';
  };

  // Handles the form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    fetchWeather(city);
  };

  return (
    // Simple inline styling to avoid external CSS frameworks.
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', padding: '20px' }}>
      <div style={{
        maxWidth: '500px',
        margin: '0 auto',
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1>Weather App</h1>
        
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            style={{ padding: '8px', width: '70%', marginRight: '10px' }}
          />
          <button 
            type="submit" 
            style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Get Weather
          </button>
        </form>

        {/* Display loading, error, or weather data based on state */}
        {loading && (
          <div style={{ color: '#555' }}>
            <p>Loading weather data...</p>
          </div>
        )}

        {error && (
          <div style={{ color: 'red' }}>
            <p>{error}</p>
          </div>
        )}

        {weatherData && (
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f8ff', border: '1px solid #cceeff', borderRadius: '5px' }}>
            <h2>{weatherData.city}</h2>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '15px' }}>
              <div>
                <p>Temperature</p>
                <p style={{ fontSize: '2em', fontWeight: 'bold' }}>{weatherData.temperature}°C</p>
              </div>
              <div>
                <p>Condition</p>
                <p style={{ fontSize: '1.2em' }}>{getWeatherDescription(weatherData.weathercode)}</p>
              </div>
              <div>
                <p>Wind Speed</p>
                <p style={{ fontSize: '1.2em' }}>{weatherData.windspeed} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
