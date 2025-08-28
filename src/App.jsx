{
  /*import { useState } from "react";

import "./App.css";
import { SearchBar } from "./components/SearchBar";
import { SearchResultsList } from "./components/SearchResultsList";
import {Faves} from "./components/Faves";
import { FavesProvider } from "./components/FavesContext";

function App() {
  const [results, setResults] = useState([]);

  return (
    <div className="App">
      <h1 >Weather App</h1>
      <FavesProvider><Faves/></FavesProvider>
      <div className="search-bar-container">
        <SearchBar setResults={setResults} />
        {results && results.length > 0 && <SearchResultsList results={results} />}
      </div>
    </div>
  );
}

export default App;*/
}
{
  /*
import { useState } from "react";
import "./App.css";
import { SearchBar } from "./components/SearchBar";
import { SearchResultsList } from "./components/SearchResultsList";
import { Faves } from "./components/Faves";
import { FavesProvider } from "./components/FavesContext";
import { WeatherDisplay } from "./components/WeatherDisplay";
import { Toggole } from "./components/Toggle";

function App() {
  const [results, setResults] = useState([]);

  return (
    <FavesProvider>
      <div className="App">
        <div className="background">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <h1>Weather App</h1>
        <Faves />
        <Toggole/>
        <div className="search-bar-container">
          <SearchBar setResults={setResults} />
          {results && results.length > 0 && (
            <SearchResultsList results={results} />
          )}
        </div>
        <div>
          <h2>London</h2>
          <WeatherDisplay />
        </div>
      </div>
    </FavesProvider>
  );
}

export default App;

*/
}
import { useState } from "react";
import "./App.css";
import { SearchBar } from "./components/SearchBar";
import { SearchResultsList } from "./components/SearchResultsList";
import { Faves } from "./components/Faves";
import { FavesProvider } from "./components/FavesContext";
import { WeatherDisplay } from "./components/WeatherDisplay";
import { Toggle } from "./components/Toggle"; // import your real toggle

function App() {
  const [results, setResults] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("London"); // default
  const [toggled, setToggled] = useState(false); // false = °C, true = °F

  return (
    <FavesProvider>
      <div className="App">
        <div className="background">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className="navbar">
          <Faves setSelectedLocation={setSelectedLocation} />
          <h1>Weather App</h1>
          {/* ✅ use your Toggle component */}
          <Toggle toggled={toggled} setToggled={setToggled} />
        </nav>

        <div className="search-bar-container">
          <SearchBar setResults={setResults} />
          {results && results.length > 0 && (
            <SearchResultsList
              results={results}
              setSelectedLocation={setSelectedLocation}
            />
          )}
        </div>

        <div>
          <h2>{selectedLocation}</h2>
          {/* ✅ pass the toggled state down */}
          <WeatherDisplay location={selectedLocation} toggled={toggled} />
        </div>
      </div>
    </FavesProvider>
  );
}

export default App;
