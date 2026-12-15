import React from "react";
import Weather from "./Weather";
import Loading from "./Loading";
import { useGlobalContext } from "../context/context";
import { FaListUl } from "react-icons/fa";

const WeatherCards = () => {
  const { forecases, loading } = useGlobalContext();

  // loading state
  if (loading) {
    return <Loading />;
  }

  // Error state when forecases is empty
  // if (forecases.length < 1) {
  //   return <h3>No weather report found for this Search</h3>;
  // }
  return (
    <>
      <div className="menu-bar flex-space">
        <h3>Forecase </h3>
        <FaListUl />
        <Weather />
      </div>
    </>
  );
};

export default WeatherCards;
