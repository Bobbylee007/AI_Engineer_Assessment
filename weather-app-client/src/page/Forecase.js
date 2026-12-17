import React from 'react'
import Navbar from '../components/Navbar'
import SearchForm from '../components/SearchForm';
import Weather from "../components/Weather";
import ForecastsCards from "../components/ForecastsCards";


const Forecase = () => {
  return (
    <>
      <Navbar main_nav="navbar" />
      <SearchForm item="Forecase" />
      <Weather />
      <ForecastsCards />
    </>
  );
}

export default Forecase
