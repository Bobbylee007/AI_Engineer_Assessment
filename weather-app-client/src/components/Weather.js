import React from "react";
import {
  FaMapMarkerAlt,
  FaCloud,
  FaSun,
  FaCloudSun,
  FaMoon,
  FaCloudMoon,
  FaWind,
  FaThermometerHalf,
  FaTint,
} from "react-icons/fa";

const Weather = () => {
  return (
    <>
      <article className="weather-card flex-vertic-center">
        <header className="flex-space mg-bl-rg">
          <div>
            <h3>
              <FaMapMarkerAlt /> Lagos
            </h3>
            <p>Today,20 Dec</p>
          </div>

          <div className="icon-textLarge">
            <FaCloudSun className="icon-hg" />
            <p>cloudy to sunny</p>
          </div>
        </header>
        <footer className="flex-space mg-bl-md">
          <div>
            <h1>28&deg;</h1>
          </div>
          <div className="flex-space">
            <div className="icon-text mg-In-sm ">
              <FaWind className="icon-sm"/>
              <p className="caption">26 km/h</p>
            </div>
            <div className="icon-text mg-In-sm ">
              <FaThermometerHalf className="icon-sm"/>
              <p className="caption">23&deg;</p>
            </div>
            <div className="icon-text mg-In-sm ">
              <FaTint className="icon-sm"/>
              <p className="caption">22%</p>
            </div>
          </div>
        </footer>
      </article>
    </>
  );
};

export default Weather;
