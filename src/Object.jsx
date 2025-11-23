import React, { useState } from "react";

function Object() {
  const [cars, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  function handleYearChange(e){
    setCar(c => ({ ...c, year: e.target.value}));
  }
  function handleMakeChange(e){
    setCar(c => ({ ...c, make: e.target.value}));
  }
  function handleModelChange(e){
    setCar(c => ({ ...c, model: e.target.value}));
  }

  return (
  <div>
    <p>Your favorite Car is: {cars.year} {cars.make} {cars.model} </p>

    <input type="number" value={cars.year} onChange={handleYearChange} /><br />
    <input type="text" value={cars.make} onChange={handleMakeChange} /><br />
    <input type="text" value={cars.model} onChange={handleModelChange} /><br />
  </div>
);
}

export default Object;
