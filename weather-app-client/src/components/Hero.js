import React from 'react'
import {FaCloudSun } from "react-icons/fa";
import { Link } from "react-router-dom";
import Loading from "../components/Loading"
import { useGlobalContext } from '../context/context';


const Hero = () => {
  const { currentWeather, loading} = useGlobalContext();
  if(loading){
    return <Loading />;
  }
  if (!currentWeather) {
    return <p className="flex-center">Loading weather...</p>;
  }
   

    const {
      name,
      main: { temp, feels_like, temp_min, temp_max },
      sys: { sunrise, sunset },
      weather: [{ description, icon }],
      dt,
    } = currentWeather;


  return (
    <div className="hero">
      <div className="hero-text">
        <h1>{name}</h1>
        <p>{new Date(dt * 1000).toLocaleTimeString()}</p>

        <h3>{Math.round(temp)}&deg;</h3>
        <h6>{description}</h6>
        {/* <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={icon.description}
          className="icon-img"
        /> */}
        <div className="flex-in">
          <FaCloudSun className="icon-hg" />
        </div>

        <div className="btn-container flex-space">
          <button className="btn btn-pri pd-bl-sm">
            <Link to="/forecase">See Forecast</Link>
          </button>
          <button className="btn btn-ghost">
            <Link to="/location">see location</Link>
          </button>
        </div>
      </div>

      <div className="hero-glass">
        <div className="glass-card">
          <h6>Feels like: {feels_like}&deg;</h6>
        </div>
        <div className="glass-card">
          <h6>high {temp_min} &deg;</h6>

          <h6>low {temp_max} &deg;</h6>
        </div>
        <div className="glass-card">
          <h6>sunrise {new Date(sunrise * 1000).toLocaleTimeString()}</h6>
          <h6>sunset {new Date(sunset * 1000).toLocaleTimeString()}</h6>
        </div>
      </div>
    </div>
  );
}

export default Hero
