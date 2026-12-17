import React from "react";
import { formatForecastTime } from "../utils/forecastUtils";
import {
  FaMapMarkerAlt,
  FaCloud,
  FaWind,
  FaThermometerHalf,
  FaTint,
} from "react-icons/fa";

const HourlyForecast = ({ item, timezone, city}) => {
     
  const {
    main: { temp, humidity },
    wind: { speed },
    clouds: { all },
    weather: [{ icon, description }],
    dt,
  } = item;

  return (
    <article className="weather-card flex-vertic-center">
      <header className="flex-space flex-vertic-center mg-bl-rg">
        <div className="">
          <FaMapMarkerAlt className="icon-lg" />
          <p>
            {city?.name}, {city?.country}
          </p>
          <h3>{formatForecastTime(dt, timezone)}</h3>
        </div>
        <div className="icon-textLarge flex-vertic-center">
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={description}
            className="icon-img"
          />
          <h6 className="pd-In-rg">{description}</h6>
        </div>
      </header>
      <footer className="flex-space mg-bl-md">
        <div>
          <h6>
            <FaThermometerHalf />
            {Math.round(temp)}°C
          </h6>
        </div>
        <div className="flex-space">
          <div className="icon-text mg-In-sm ">
            <FaWind className="icon-sm" />
            <p className="caption">{speed}m/s</p>
          </div>
          <div className="icon-text mg-In-sm ">
            <FaTint className="icon-sm" />
            <p className="caption">{humidity}%</p>
          </div>

          <div className="icon-text mg-In-sm ">
            <FaCloud className="icon-sm" />
            <p className="caption">{all}%</p>
          </div>
        </div>
      </footer>
    </article>
  );
};

export default HourlyForecast;
