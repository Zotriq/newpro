import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/Home.css";
import s from "../assets/s.png";

function Home() {
  const navigate = useNavigate();
  const [cities, setCities] = useState([]);

  // 1. Core function to fetch initial dashboard entries from DB
  const fetchCities = async () => {
    try {
      const response = await fetch("http://localhost:5115/api/cities");
      const data = await response.json();
      setCities(data);
      
      // Trigger live updates from the OpenWeather API immediately using the baseline list
      refreshWeatherFromAPI(data);
    } catch (error) {
      console.log(error);
    }
  };

  // 2. Freshness Engine: Pulls data from live OpenWeather API endpoints
  const refreshWeatherFromAPI = async (currentCitiesList) => {
    if (!currentCitiesList || currentCitiesList.length === 0) return;

    const apiKey = import.meta.env.VITE_APP_ID;
    
    // Process live lookups concurrently to keep rendering smooth and lightning-fast
    const updatedCities = await Promise.all(
      currentCitiesList.map(async (cityItem) => {
        try {
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityItem.cityName}&appid=${apiKey}&units=metric`;
          const res = await fetch(url);
          
          if (!res.ok) return cityItem; // Keep database record if a single query drops
          
          const freshData = await res.json();
          
          // Return the updated UI object directly to state
          return {
            ...cityItem,
            temperature: Math.floor(freshData.main.temp),
            weatherCondition: freshData.weather[0].main,
            humidity: freshData.main.humidity,
            windSpeed: freshData.wind.speed,
            pressure: freshData.main.pressure,
            timeZoneValue: freshData.timezone,
            icon: freshData.weather[0].icon
          };
        } catch (err) {
          console.error(`Could not refresh live data for ${cityItem.cityName}:`, err);
          return cityItem; 
        }
      })
    );

    setCities(updatedCities);
  };

  // 3. Mount Lifecycle with a clean 60-second structural interval loop
  useEffect(() => {
    fetchCities();

    const intervalId = setInterval(() => {
      setCities((prevCities) => {
        refreshWeatherFromAPI(prevCities);
        return prevCities;
      });
    }, 60000); // Refreshes every 60 seconds

    return () => clearInterval(intervalId); // Clean up on unmount to prevent leaks
  }, []);

  // Helper function to return formatted local hour strings for subtitles
  const getDisplayTime = (timeZoneOffset) => {
    try {
      const utcDate = new Date();
      const localDate = new Date(utcDate.getTime() + (timeZoneOffset * 1000));
      let hours = localDate.getUTCHours();
      let minutes = localDate.getUTCMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      minutes = minutes < 10 ? `0${minutes}` : minutes;
      return `${hours}:${minutes} ${ampm}`;
    } catch {
      return "My Location";
    }
  };

  return (
    <div className="home">
      <div className="home-header">
        <h1>Weather</h1>
        <button className="menu-dot-btn">•••</button>
      </div>

      <div className="city-list">
        {cities.map((item) => (
          <div
            key={item.id}
            className="weather-card"
            onClick={() => navigate(`/weather/${item.cityName}`)}
          >
            <div className="card-left">
              <h2 className="city-name">{item.cityName}</h2>
              <p className="city-time">
                {item.timeZoneValue ? getDisplayTime(item.timeZoneValue) : "My Location"}
              </p>
              <p className="condition-text">{item.weatherCondition}</p>
            </div>

            <div className="card-right">
              <span className="card-temp">{item.temperature}°</span>
              <div className="high-low-container">
                <span>H:{item.temperature}°</span>
                <span>L:{Math.max(item.temperature - 8, 0)}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Bottom Input Pill Bar */}
      <div className="search-bar-fixed-wrapper">
        <div className="search-bar-bottom" onClick={() => navigate("/search")}>
          <div className="search-left-side">
            <span className="search-icon"><img src={s} alt="search" /></span>
            <span className="search-text">Search for a city or airport</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;