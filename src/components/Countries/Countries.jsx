// use rsc

import React, { use, useState } from "react";
import Country from "../country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const countries = use(countriesPromise);
  // console.log(countries);

  const handleVisitedCountries = (country) => {
    console.log("visited countries clicked", country);

    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  const [visitedFlag, setVisitedFlag] = useState([]);

  const handleVisitedFlag = (flag) => {
    // console.log("flag added", flag);
    const newVisitedFlag = [...visitedFlag, flag];
    setVisitedFlag(newVisitedFlag);
  };

  return (
    <div>
      <h1>Traveling Countries : {countries.length}</h1>
      <h3>Traveled so far : {visitedCountries.length}</h3>
      <div className="visited_flag_container">
        {visitedFlag.map((flag) => (
          <img src={flag}></img>
        ))}
      </div>
      <ol>
        {visitedCountries.map((country) => (
          <li>{country.name.common}</li>
        ))}
      </ol>

      <div className="countries">
        {countries.map((country) => (
          <Country
            handleVisitedFlag={handleVisitedFlag}
            handleVisitedCountries={handleVisitedCountries}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
