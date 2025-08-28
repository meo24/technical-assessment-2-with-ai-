{/*import "./SearchResult.css";
import { BsThreeDots } from "react-icons/bs";
import { useContext } from "react";
import { FavesContext } from "./FavesContext";

export const SearchResult = ({ result }) => {
  const {addFave, removeFave} = useContext(FavesContext);

  return (
    <div
      className="search-result"
      onClick={(e) => console.log(`You clicked on ${result.name}`)}
    >
      {result.name}

      <div className="menu-container">
        <BsThreeDots className="menu-icon" />

        <ul className="menu">
          <li
            id="createFave"
            onClick={(e) => {
              e.stopPropagation();
              {/*faveplaces.push(result.name);*/}{/*}
              addFave(result.name);
              console.log(faveplaces);
            }}
          >
            Add to Favorites
          </li>
          <li
            id="deleteFave"
            onClick={(e) => {
              e.stopPropagation();
              {/*const index = faveplaces.indexOf(result.name);
              if (index > -1) {
                faveplaces.splice(index, 1);
              }
              removeFave(result.name)
              console.log(faveplaces);
            }}
          >
            Delete from Favourites
          </li>
        </ul>
      </div>
    </div>
  );
};
*/}

import "./SearchResult.css";
import { BsThreeDots } from "react-icons/bs";
import { useContext } from "react";
import { FavesContext } from "./FavesContext";

export const SearchResult = ({ result, setSelectedLocation }) => {
  const { addFave, removeFave, faveplaces } = useContext(FavesContext);

  return (
    <div
      className="search-result"
      onClick={() => {
        setSelectedLocation(result.name);
      }}
    >
      {result.name}

      <div className="menu-container">
        <BsThreeDots className="menu-icon" />
        <ul className="menu">
          <li
            id="createFave"
            onClick={(e) => {
              e.stopPropagation();
              addFave(result.name);
            }}
          >
            Add to Favorites
          </li>
          <li
            id="deleteFave"
            onClick={(e) => {
              e.stopPropagation();
              removeFave(result.name);
            }}
          >
            Delete from Favourites
          </li>
        </ul>
      </div>
    </div>
  );
};
