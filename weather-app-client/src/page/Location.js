import React from 'react'
import Navbar from "../components/Navbar";
import SearchForm from "../components/SearchForm";

const Location = () => {
  return (
    <>
      <Navbar main_nav="navbar" />
      <SearchForm item='Location'/>
    </>
  );
}

export default Location
