import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import "./Weather.css";
import { FaWind } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
const Weather = () => {
  let [city, setCity] = useState("");
  let [weather, setWeather] = useState("");
  let [error, setError] = useState("");
  let API_kEY = "db5dd2642bcd435b5b57d0be3438df92";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_kEY}`;
  let handleOnChange = (e) => {
    setCity(e.target.value);
    console.log(e.target.value);
  };

  async function FetchData() {
    try {
      let response = await fetch(url);
      let data = await response.json();
      if (response.ok) {
        setWeather(data);
        console.log(data);
        setError("");
      } else {
        setError("no data found please enter right city name!");
      }
    } catch (error) {}

    setWeather(data);
  }
  return (
    <>
      <div className="weather">
        <input
          type="text"
          value={city}
          placeholder="Enter city Name"
          onChange={handleOnChange}
        ></input>
        <button onClick={() => FetchData()}>
          <FaSearch />
        </button>
        {error && <p className="errorMessage">{error}</p>}
        {weather && weather.weather && (
          <div className="weatherInformation">
            <div className="weatherImage">
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
              <h3 className="desc">{weather.weather[0].description}</h3>
            </div>
            <div className="weatherTemperature">
              {weather.main.temp}
              <span>&deg;c</span>
            </div>
            <div className="cityCountry">
              <CiLocationOn className="Icon" />
              <p>{weather.name}</p>
              <span>{weather.sys.country}</span>
            </div>
            <div className="lastInformation">
              <div className="leftside">
                <FaWind />
                <p>
                  {weather.wind.speed}
                  <span>Km/hr</span>
                </p>
                <p>Wind Speed</p>
              </div>
              <div className="rightside">
                <WiHumidity />
                <p>{weather.main.humidity}</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default Weather;
