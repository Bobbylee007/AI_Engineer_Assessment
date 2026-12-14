import React from 'react'
import { FaBars, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";


const Navbar = (props) => {
  
  return (
    <nav className={props.main_nav}>
      <FaBars className="icon" />
      <h3>
        <Link to="/">weather App</Link>
      </h3>
      <FaSearch className="icon" />
      {props.Children}
    </nav>
  );
}

export default Navbar
