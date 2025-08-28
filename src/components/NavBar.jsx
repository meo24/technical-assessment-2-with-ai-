import React from "react";
import { Faves } from "./Faves";
import { Toggle } from "./Toggle";
import "./Navbar.css";

export const Navbar = ({ toggled, setToggled }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Faves setSelectedLocation={setLocation} toggled={toggled} />
      </div>
      
      <h1 className="navbar-title">Weather App</h1>
      
      <div className="navbar-right">
        <Toggle toggled={toggled} setToggled={setToggled} />
      </div>
    </nav>
  );
};
