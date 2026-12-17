import React, { useState } from "react";

import Loading from "./Loading";
import { useGlobalContext } from "../context/context";
import WeatherHourly from "./WeatherHourly";


const Weather = () => {
  const { forecasts, loading } = useGlobalContext();
  const [selectedHour, setSelectedHour] = useState(0);
  // loading state
  if (loading) {
    return <Loading />;
  }
  // Validate forecast data
  if (!forecasts?.forecast?.length) {
    return (
      <div className="flex-center pd-In-rg ">
        <h3>No weather report found for this search.</h3>
      </div>
    );
  }

  // Get available forecast options
  const hours = [0, 3, 6];
  return (
    <>
      <article className="weather-center mg-bl-xl">
        <h3>Today's Weather</h3>

        <div className="hour-selector flex-packed">
          {hours.map((hour) => (
            <button
              key={hour}
              className={
                selectedHour === hour ? "active btn btn-pri" : "btn pd-In-sm pd-bl-sm"
              }
              onClick={() => setSelectedHour(hour)}
            >
              {hour === 0 ? "Now" : `+  ${hour} hours`}
            </button>
          ))}
        </div>

        <div className="hourly-forecast">
          <WeatherHourly
            item={forecasts.forecast[selectedHour / 3]}
            timezone={forecasts.timezone}
          />
        </div>

        {/* UI display hourly */}
        {/* <div className="hourly-forecast">
        {forecasts.forecast.map((item) => (
          <WeatherHourly
            key={item.dt}
            item={item}
            timezone={forecasts.timezone}
          />
        ))}
      </div> */}
      </article>
    </>
  );
};;

export default Weather;
