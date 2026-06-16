function WeatherCard({ weather, error }) {
  if (error) {
    return <h1>"{error}" Please Enter a valid City </h1>;
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="weather-card">
      <h1  className="weather-title">Your city Weather details:</h1>

      <img src={"http:" + weather.icon} alt={weather.text} className="weather-icon" />
      <p className="weather-condition">{weather.text}</p>

      <div className="weather-info">City: {weather.City}</div>

      <div className="weather-info">Temperature: {weather.Temperature}°C</div>

      <div className="weather-info">Humidity: {weather.Humidity}%</div>

      <div className="weather-info">Wind: {weather.wind} km/h</div>
    </div>
  );
}

export default WeatherCard;
