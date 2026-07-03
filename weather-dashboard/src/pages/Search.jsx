import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Search.css";
import s from "../assets/s.png"; // Re-using your search icon asset

function Search() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (city.trim() === "") {
      alert("Please enter a city");
      return;
    }
    navigate(`/weather/${city}`);
  };

  return (
    <div className="ios-search-container">
      {/* Search Header Row Component */}
      <div className="ios-search-header">
        <div className="ios-input-wrapper">
          <img src={s} alt="Search" className="ios-search-input-icon" />
          <input
            type="text"
            placeholder="Search for a city or airport"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            className="ios-search-input"
            autoFocus
          />
          {city && (
            <button className="ios-clear-btn" onClick={() => setCity("")}>
              ✕
            </button>
          )}
        </div>
        
        <button className="ios-cancel-btn" onClick={() => navigate("/")}>
          Cancel
        </button>
      </div>

      {/* Decorative prompt background state helper text block */}
      <div className="ios-search-placeholder-tip">
        <p>Enter a city name to view detailed live forecasts.</p>
      </div>
    </div>
  );
}

export default Search;