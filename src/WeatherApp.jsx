import SearchComponent from "./SearchComponent.jsx";
import WeatherCard from "./WeatherCard";
import React, { useState } from "react";
function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLoad = () => {
    return <h2>Loading.....</h2>;
  };
  async function fetachWeather(city) {
    setLoading(true);
    const URL = `https://api.weatherapi.com/v1/current.json?key=510b3a4131f64be5bad190512261306&q=${city}`;
    const response = await fetch(URL);
    const data = await response.json();
    setLoading(false);
    if (data.error) {
      setError(city);
    } else {
      const Weatherdata = {
        City: data.location.name,
        Temperature: data.current.temp_c,
        Humidity: data.current.humidity,
        wind: data.current.wind_kph,
        icon: data.current.condition.icon,
        text: data.current.condition.text,
      };

      setWeather(Weatherdata);
      setError("");
    }
  }

  return (
    <div className="app">
      <SearchComponent onSearch={fetachWeather} />

      {loading ? handleLoad() : <WeatherCard weather={weather} error={error} />}
    </div>
  );
}

export default WeatherApp;
