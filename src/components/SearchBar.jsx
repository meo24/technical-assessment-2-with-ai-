import React, { useState } from "react";

import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

export const SearchBar = ({ setResults }) => {
  const [input, setInput] = useState("");

  const fetchData = (value) => {
    if (!value) {
      setResults([]);
      return;
    }

    fetch(`https://api.weatherapi.com/v1/search.json?key=ae23fc0344234517a96161837252008&q=${value}`)
      .then((response) => response.json())
      .then((json) => {
        // json is already an array of location objects
        const results = json.filter((location) =>
          location.name.toLowerCase().includes(value.toLowerCase())
        );
        setResults(results);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setResults([]);
      });
  };

  const handleChange = (value) => {
    setInput(value);
    fetchData(value);
  };

  return (
    <div className="input-wrapper">
      <FaSearch id="search-icon" />
      <input
        placeholder="Type to Search..."
        value={input}
        onChange={(e) => handleChange(e.target.value)}
      />
    
    </div>
    
  );
};
