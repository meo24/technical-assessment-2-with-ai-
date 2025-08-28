{/*import React from "react";
import "./WeatherDisplay.css";
import { FavesContext } from "./FavesContext";

export const WeatherDisplay = () => {
  return (
    <div className="container">
      <div className="item" id="day1">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day2">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day3">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day4">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day5">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day6">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
      <div className="item" id="day7">
        <div>Date</div>
        <div>Icon</div>
        <div>Temp</div>
      </div>
    </div>
  );
};

*/}

/*
import React, { useEffect, useState } from "react";
import "./WeatherDisplay.css";
import { FaToggleOn } from "react-icons/fa";
import { FaToggleOff } from "react-icons/fa";

export const WeatherDisplay = ({ location }) => {
  const [forecast, setForecast] = useState([]);
  const [toggled, setToggled] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!location) return;
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=ae23fc0344234517a96161837252008&q=${location}&days=7&aqi=no&alerts=no`
        );
        const data = await response.json();
        setForecast(data.forecast.forecastday || []);
      } catch (error) {
        console.error("Error fetching weather:", error); 
      }
    };

    fetchWeather();
  }, [location]); // this will refetch when the location changes

  return (
    <div className="container">
      {forecast.map((day, index) => (
        <div key={index} className="item">
          <div>{day.date}</div> // Displays the current date
          <div>
            <img src={day.day.condition.icon}/> // Displays the current weatehr icon
          </div>
          <div>{day.day.avgtemp_c}°C</div> // Displays the current temp
        </div>
      ))}
        <div>
        <button 
        className={`toggle-btn ${toggled ? "toggled" : ""}`}
          onClick={()=> setToggled (!toggled)}
          >
            <div className="thumb"></div>
          </button>
      </div>
    </div>
  );
};
*/
import React, { useEffect, useState } from "react";
import "./WeatherDisplay.css";

export const WeatherDisplay = ({ location, toggled }) => {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!location) return;
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=ae23fc0344234517a96161837252008&q=${location}&days=1&aqi=no&alerts=no`
        );
        const data = await response.json();

        // Grab the next 7 hours from current time
        const now = new Date().getHours();
        const hours = data.forecast.forecastday[0].hour
          .filter((h) => parseInt(h.time.split(" ")[1].split(":")[0]) >= now)
          .slice(0, 7);

        setForecast(hours);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, [location]);

  return (
    <div className="container">
      {forecast.map((hour, index) => (
        <div key={index} className="item">
          <div>{hour.time.split(" ")[1]}</div>
          <div>
            <img src={hour.condition.icon} alt={hour.condition.text} />
          </div>
          <div>
            {toggled ? `${hour.temp_f}°F` : `${hour.temp_c}°C`}
          </div>
        </div>
      ))}
    </div>
  );
};
