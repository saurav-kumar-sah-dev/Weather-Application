import { useEffect, useState } from "react";
import Search from "../search";

export default function Weather() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "ac5955d9e15df5ba70400ad0027ad464";

  // Fetch weather data (supports city, state, country, pincode)
  async function getWeatherData(param) {
    try {
      setLoading(true);
      setError("");
      let response;

      // Check if input is a pincode (numeric)
      if (/^\d+$/.test(param)) {
        response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?zip=${param},IN&appid=${API_KEY}`
        );
      } else {
        response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=${API_KEY}`
        );
      }

      const data = await response.json();

      if (data.cod === "404") {
        setError("Location not found! Please try again.");
        setWeatherData(null);
      } else {
        setWeatherData(data);
      }

      setLoading(false);
    } catch (err) {
      console.log("Error fetching data:", err);
      setLoading(false);
      setError("Something went wrong. Please try again!");
    }
  }

  // Handle search button click
  async function handleSearch() {
    if (search.trim() === "") {
      setError("Please enter a location!");
      return;
    }
    getWeatherData(search);
  }

  // Get current date
  function getCurrentDate() {
    return new Date().toLocaleDateString("en-us", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  // Default weather for Delhi
  useEffect(() => {
    getWeatherData("Delhi");
  }, []);

  return (
    <div>
      <Search search={search} setSearch={setSearch} handleSearch={handleSearch} />

      {loading ? (
        <div className="loading">Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : weatherData ? (
        <div>
          {/* City Name */}
          <div className="city-name">
            <h2>
              {weatherData?.name}, <span>{weatherData?.sys?.country}</span>
            </h2>
          </div>

          {/* Date */}
          <div className="date">
            <span>{getCurrentDate()}</span>
          </div>

          {/* Temperature in °C */}
          <div className="temp">
            {weatherData?.main?.temp
              ? `${(weatherData.main.temp - 273.15).toFixed(2)}°C`
              : ""}
          </div>

          {/* Weather Description */}
          <p className="description">
            {weatherData?.weather?.[0]?.description || ""}
          </p>

          {/* Extra Weather Info */}
          <div className="weather-info">
            <div className="column">
              <div>
                {/* Wind Speed in km/h */}
                <p className="wind">
                  {weatherData?.wind?.speed
                    ? `${(weatherData.wind.speed * 3.6).toFixed(2)} km/h`
                    : ""}
                </p>
                <p>Wind Speed</p>
              </div>
            </div>

            <div>
              <div>
                <p className="humidity">{weatherData?.main?.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
