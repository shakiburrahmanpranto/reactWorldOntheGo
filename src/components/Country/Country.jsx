import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
  // console.log(country.flags);
  //console.log(handleVisitedCountries);
  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    //console.log("visited clicked");

    //color hover 1
    //   setVisited(true);
    //   if (visited === true) {
    //     setVisited(false);
    //   } else {
    //     setVisited(true);
    //   }
    //color hover 2
    setVisited(!visited);
    handleVisitedCountries(country);
  };

  return (
    <div className={`country ${visited && `country-visited`}`}>
      <h3>Name : {country.name.common}</h3>
      <img src={country.flags.png}></img>
      <p>Independent : {country.independent ? "Free" : "Not Free"}</p>
      <p>Populaton : {country.population}</p>
      {/*<button onClick={handleVisited}>Not Visited</button>*/}
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not visited yet"}
      </button>
      {/*<button onClick={handleVisitedFlag(country.flags.png)}>
        Add Visited Flag
      </button>*/}
      <button onClick={() => handleVisitedFlag(country.flags.png)}>
        Add Visited Flag
      </button>
    </div>
  );
};

export default Country;
