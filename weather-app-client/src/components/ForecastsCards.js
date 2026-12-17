import React from "react";
import {
  forecastByDay,
  formatForecastDate,
} from "../utils/forecastUtils";
import { FaList} from "react-icons/fa";


import { useGlobalContext } from "../context/context";

const ForecastsCards = () => {
  const { forecasts } = useGlobalContext();

  const dailyForecast = forecastByDay(forecasts);

  return (
    <>
      <article className="weather-center mg-bl-md">
        <div className="menu-bar pd-In-rg">
          <h3>Forecast</h3>
          <div className="menu-icon">
            <FaList />
          </div>
        </div>
        <div className="content-day">
          {dailyForecast.map((day) => (
            <div key={day.date} className="weather-card ">
              <h3>{formatForecastDate(day.date)}</h3>

              <div className="daily-weather-icon">
                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt={day.description}
                />

                <p>{day.description}</p>
              </div>

              <div className="daily-temperature">
                <p>Max: {Math.round(day.maxTemp)}°C</p>
                <p>Min: {Math.round(day.minTemp)}°C</p>
              </div>
            </div>
          ))}
        </div>
      </article>
    </>
  );
};

export default ForecastsCards;
