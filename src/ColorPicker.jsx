import React, { useState } from 'react'
import "./ColorPicker.css";

function ColorPicker() {

    const [color, setColor] = useState("#FFFF");

    function handleColorChange(e) {
        setColor(e.target.value);
    }

  return (
    <div className='container'>
        <h1>Color Picker</h1>
        <div className="color-display" style={{backgroundColor: color}} >
            <p>Selected Color : {color}</p>
        </div>
        <label>Select a Color</label>
        <input type="color" value={color} onChange={handleColorChange} />
    </div>
  )
}

export default ColorPicker