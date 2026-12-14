import React from 'react'
import Navbar from '../components/Navbar'
import SearchForm from '../components/SearchForm';
import WeatherCards from '../components/WeatherCards';

const Forecase = () => {
  return (
    <>
      <Navbar main_nav="navbar" />
      <SearchForm item='Forecase'/>
      <WeatherCards />
    </>
  );
}

export default Forecase
