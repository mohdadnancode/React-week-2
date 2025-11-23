import React, { useContext } from 'react'
import { InputContext } from './ContextExample'

function Demo() {
    const {setInput, navigate} = useContext(InputContext);
  return (
    <div>
        <input type="text"
        placeholder='Enter anything'
        onChange={(e) =>setInput(e.target.value)}
        />
        <button onClick={() => navigate("/home")}>Send</button>
    </div>
  )
}

export default Demo