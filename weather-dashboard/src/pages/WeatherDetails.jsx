import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../css/WeatherDetails.css";

const WeatherDetails = () => {
    const { city } = useParams();
    const navigate = useNavigate();

    const [weatherData, setWeatherData] = useState(null);
    const [timelineData, setTimelineData] = useState([]);

    const search = async (cityName) => {
        try {
            const apiKey = import.meta.env.VITE_APP_ID;
            
   
            const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
            
      
            const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`;

   
            const [currentRes, forecastRes] = await Promise.all([
                fetch(currentWeatherUrl),
                fetch(forecastUrl)
            ]);

            if (!currentRes.ok || !forecastRes.ok) {
                throw new Error("City not found or timeline fetch failed");
            }

            const currentData = await currentRes.json();
            const forecastData = await forecastRes.json();

            // Set current layout metrics
            setWeatherData({
                humidity: currentData.main.humidity,
                windSpeed: currentData.wind.speed,
                temperature: Math.floor(currentData.main.temp),
                location: currentData.name,
                groundlevel: currentData.main.grnd_level || "N/A",
                pressure: currentData.main.pressure,
                sealevel: currentData.main.sea_level || "N/A",
                time: currentData.timezone,
                condition: currentData.weather[0].main,
                icon: currentData.weather[0].icon
            });

            // Map out the live 3-hour intervals from API response list 
            const formattedTimeline = forecastData.list.slice(0, 8).map((item, index) => {
                let displayTime = "";
                if (index === 0) {
                    displayTime = "Now";
                } else {
                    // Extract time using the item's dt unix timestamp
                    const dateObj = new Date(item.dt * 1000);
                    let hours = dateObj.getHours();
                    const ampm = hours >= 12 ? "PM" : "AM";
                    hours = hours % 12;
                    hours = hours ? hours : 12; // Adjust 0 hours to 12
                    displayTime = `${hours} ${ampm}`;
                }

                return {
                    time: displayTime,
                    temp: Math.floor(item.main.temp),
                    icon: item.weather[0].icon
                };
            });

            setTimelineData(formattedTimeline);

        } catch (error) {
            console.error(error);
            alert("City not found");
        }
    };

    useEffect(() => {
        search(city);
    }, [city]);

    const addCity = async () => {
        try {
            // 1. Fetch current stored cities to check for duplicates
            const checkResponse = await fetch("http://localhost:5115/api/cities");
            if (!checkResponse.ok) {
                throw new Error("Failed to verify existing cities database");
            }
            
            const existingCities = await checkResponse.json();

            // 2. Check if the city name already exists (case-insensitive)
            const isDuplicate = existingCities.some(
                (item) => item.cityName.toLowerCase() === weatherData.location.toLowerCase()
            );

            if (isDuplicate) {
                alert(`${weatherData.location} is already added to your dashboard!`);
                return; // Stop execution here
            }

            // 3. Proceed with POST if it's a new city
            const response = await fetch("http://localhost:5115/api/cities", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cityName: weatherData.location,
                    temperature: weatherData.temperature,
                    humidity: weatherData.humidity,
                    windSpeed: weatherData.windSpeed,
                    pressure: weatherData.pressure,
                    groundLevel: String(weatherData.groundlevel ?? ""),
                    seaLevel: String(weatherData.sealevel ?? ""),
                    weatherCondition: weatherData.condition,
                    timeZoneValue: weatherData.time,
                    icon: weatherData.icon
                })
            });

            if (response.ok) {
                alert(`${weatherData.location} added successfully`);
                navigate("/");
            } else {
                alert("Failed to add city");
            }
        } catch (error) {
            console.log(error);
            alert("Error while saving city");
        }
    };

    if (!weatherData) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="weather-container">
            {/* Header section matching iPhone layout */}
            <div className="weather-header">
                <h1 className="location">{weatherData.location}</h1>
                <p className="temperature">{weatherData.temperature}°</p>
                <p className="condition">{weatherData.condition}</p>
            </div>

            {/* Scrollable Timeline Card loaded dynamically via free API parameters */}
            <div className="ios-card hourly-timeline">
                <p className="card-summary">
                    Currently experiencing {weatherData.condition.toLowerCase()} conditions. Wind gusts are up to {weatherData.windSpeed} km/h.
                </p>
                <hr className="divider" />
                <div className="hourly-scroll">
                    {timelineData.map((item, index) => (
                        <div key={index} className="hourly-item">
                            <span className="hourly-time">{item.time}</span>
                            <img 
                                src={`https://openweathermap.org/img/wn/${item.icon}.png`} 
                                alt="conditions" 
                                className="hourly-icon"
                            />
                            <span className="hourly-temp">{item.temp}°</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Info Grid Boxes */}
            <div className="ios-card metrics-grid">
                <div className="metric-box">
                    <span className="metric-label">HUMIDITY</span>
                    <p className="metric-value">{weatherData.humidity}%</p>
                </div>
                <div className="metric-box">
                    <span className="metric-label">WIND</span>
                    <p className="metric-value">{weatherData.windSpeed} km/h</p>
                </div>
                <div className="metric-box">
                    <span className="metric-label">PRESSURE</span>
                    <p className="metric-value">{weatherData.pressure} hPa</p>
                </div>
                <div className="metric-box">
                    <span className="metric-label">TIMEZONE</span>
                    <p className="metric-value">
                        UTC {weatherData.time >= 0 ? "+" : ""}{weatherData.time / 3600}
                    </p>
                </div>
                <div className="metric-box">
                    <span className="metric-label">SEA LEVEL</span>
                    <p className="metric-value">{weatherData.sealevel}</p>
                </div>
                <div className="metric-box">
                    <span className="metric-label">GROUND LEVEL</span>
                    <p className="metric-value">{weatherData.groundlevel}</p>
                </div>
            </div>

            <button className="add-btn" onClick={addCity}>
                Add City
            </button>
        </div>
    );
};

export default WeatherDetails;