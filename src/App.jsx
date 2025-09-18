/* eslint-disable no-unused-vars */

import React, { useState } from "react";
import axios from "axios";

const api = {
  key: "*****API_KEY******",
  base: "https://api.openweathermap.org/data/2.5",
};

function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");

  const url = `${api.base}/weather?q=${location}&units=metric&appid=${api.key}`;

  const searchLocation = async (e) => {
    if (e.key === "Enter") {
      const response = await axios.get(url);
      setData(response.data);
      setLocation("");
    }
  };

  return (
    <div className="app">
      <div className="search">
        <input
          type="text"
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
          }}
          onKeyDown={searchLocation}
          placeholder="Enter location"
          spellCheck="false"
        />
      </div>
      <div className="container">
        <div className="top">
          <div className="locaion">
            <p>{data.name}</p>
          </div>
          <div className="temp">
            {data.main ? <h1>{data.main.temp.toFixed()}°C</h1> : null}
          </div>
          <div className="description">
            {data.weather ? <p>{data.weather[0].main} </p> : null}
          </div>
        </div>
        {data.main && (
          <div className="bottom">
            <div className="feels">
              {data.main ? (
                <p className="bold">{data.main.feels_like.toFixed()}°C</p>
              ) : null}
              <p>Feels Like</p>
            </div>
            <div className="humidty">
              {data.main ? <p className="bold">{data.main.humidity}%</p> : null}
              <p>Humidity</p>
            </div>
            <div className="wind">
              {data.wind ? <p className="bold">{data.wind.speed.toFixed()} KMH</p> : null}
              <p>Wind Speed</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
