/*This class is used to globalise the favepaces array so that all classes can acess this information */
import React, { createContext, useState, useEffect } from "react";

export const FavesContext = createContext();

export const FavesProvider = ({ children }) => {
  const [faveplaces, setFaveplaces] = useState([]);

  // Load favourites once on mount
  useEffect(() => {
    const stored = localStorage.getItem("faveplaces");
    if (stored) {
      try {
        setFaveplaces(JSON.parse(stored));
      } catch (e) {
        console.error("Error parsing localStorage data:", e);
      }
    }
  }, []);

  // Save whenever favourites change
  useEffect(() => {
    if (faveplaces.length > 0) {
      localStorage.setItem("faveplaces", JSON.stringify(faveplaces));
    }
  }, [faveplaces]);

  const addFave = (place) => {
    setFaveplaces((prev) =>
      prev.includes(place) ? prev : [...prev, place] // avoid duplicates
    );
  };

  const removeFave = (place) => {
    setFaveplaces((prev) => prev.filter((p) => p !== place));
  };

  return (
    <FavesContext.Provider value={{ faveplaces, addFave, removeFave }}>
      {children}
    </FavesContext.Provider>
  );
};
