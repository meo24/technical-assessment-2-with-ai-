import React, { useContext, useEffect, useState } from "react";
import { IoStar } from "react-icons/io5";
import { FavesContext } from "./FavesContext";
import "./Faves.css";

export const Faves = ({ setSelectedLocation, toggled }) => {
  const { faveplaces } = useContext(FavesContext);
  const [temps, setTemps] = useState({});
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchTemps = async () => {
      const results = {};
      for (const place of faveplaces) {
        try {
          const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=ae23fc0344234517a96161837252008&q=${place}&aqi=no`
          );
          const data = await response.json();
          results[place] = {
            c: data.current.temp_c,
            f: data.current.temp_f,
          };
        } catch (error) {
          console.error("Error fetching temp for", place, error);
        }
      }
      setTemps(results);
    };

    if (faveplaces.length > 0) {
      fetchTemps();
    }
  }, [faveplaces]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".faves-menu")) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="faves-menu">
      <IoStar
        className="star-icon"
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <ul className="faves-dropdown">
          {faveplaces.length === 0 ? (
            <li className="empty">No favourites yet</li>
          ) : (
            faveplaces.map((place, i) => (
              <li
                key={i}
                onClick={() => {
                  setSelectedLocation(place);
                  setOpen(false);
                }}
                className="faves-item"
              >
                <span>{place}</span>
                <span className="temp">
                  {temps[place]
                    ? toggled
                      ? `${temps[place].f}°F`
                      : `${temps[place].c}°C`
                    : "…"}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};
