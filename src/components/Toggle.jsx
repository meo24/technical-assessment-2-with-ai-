import React from "react";
import "./Toggle.css";

export const Toggle = ({ toggled, setToggled }) => {
  return (
    <div 
      className={`toggle-btn ${toggled ? "toggled" : ""}`} 
      onClick={() => setToggled(!toggled)}
    >
      <div className="thumb"></div>
    </div>
  );
};
