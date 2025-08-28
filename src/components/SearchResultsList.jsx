import React from "react";
import { SearchResult } from "./SearchResult";
import "./SearchResultsList.css"

export const SearchResultsList = ({ results, setSelectedLocation }) => {
  return (
    <div className="results-list">
      {results.map((result, id) => (
        <SearchResult 
          result={result} 
          key={id} 
          setSelectedLocation={setSelectedLocation} 
        />
      ))}
    </div>
  );
};
/*Displays the filtered results from SearchRelt, rendering them as a scrollabel manu*/

