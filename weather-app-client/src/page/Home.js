import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Content from "../components/Content";
import { FaBars, FaSearch } from "react-icons/fa";
import { useGlobalContext } from "../context/context";

    


const Home = () => {
  return (
    <>
      <header className="main-header">
        <Navbar main_nav="main-nav">
          <FaBars className="icon" />
          <h3>weather App</h3>
          <FaSearch className="icon" />
        </Navbar>
        <Hero />
        {/* <Content /> */}
      </header>
    </>
  );
};

export default Home;
