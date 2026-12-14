import React from 'react'
import { FaCloud,FaSun,FaCloudSun,FaMoon,FaCloudMoon } from "react-icons/fa";

const Content = () => {
  return (
    <>
      <div className="content-hour">
        <h3>today, Hour by hour </h3>
        <div className="hourly">
          <div className="hour-card active">
            <h3>now</h3>
            <FaCloudSun className="icon-lg" />
            <h6>28&deg;</h6>
          </div>
          <div className="hour-card ">
            <h3>12 PM</h3>
            <FaSun className="icon-lg" />
            <h6>24&deg;</h6>
          </div>
          <div className="hour-card ">
            <h3>3 PM</h3>
            <FaCloud className="icon-lg" />
            <h6>27&deg;</h6>
          </div>
          <div className="hour-card ">
            <h3>5 PM</h3>
            <FaMoon className="icon-lg" />
            <h6>22&deg;</h6>
          </div>
          <div className="hour-card ">
            <h3>5 PM</h3>
            <FaCloudMoon className="icon-lg" />
            <h6>18&deg;</h6>
          </div>
        </div>
      </div>
    </>
  );
}

export default Content
