import React, { useState } from 'react'

function Array() {

    const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value = "";

        setFoods(f => [...f, newFood])
    }

    function handleRemoveFood(index){
        setFoods(foods.filter((_, i) => i !== index))
    }

  return (
    <div>
        <h2>List of Foods</h2>
        <ul>
            {foods.map((foods, index) =>
            <li key={index} onClick={() => handleRemoveFood(index)}>
                {foods}
            </li>)}
        </ul>

        <input type="text" id='foodInput' placeholder='enter Food name' />
        <button onClick={handleAddFood}>Add Food</button>
    </div>
  )
}

export default Array