import React from 'react'
import {FaCloudSun } from "react-icons/fa";
import { Link } from "react-router-dom";


const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>15&deg;</h1>
        <div className="flex-in">
          <h6>partly sunny</h6>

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
          <h6>
            feel like 28&deg;
          </h6>
        </div>
        <div className="glass-card">
          <h6>
            high 28 &deg;
          </h6>

          <h6>
            low 28 &deg;
          </h6>
        </div>
        <div className="glass-card">
          <h6>sunrise 6:36 am</h6>
          <h6>sunset 5:18 pm</h6>
        </div>
      </div>
    </div>
  );
}

export default Hero
