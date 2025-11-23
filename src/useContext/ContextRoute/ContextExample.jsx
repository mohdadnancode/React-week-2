import React, { createContext, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Home from './Home';
import Demo from './Demo';

export const InputContext = createContext();

function ContextExample() {

    const [input, setInput] = useState();
    const navigate = useNavigate();

  return (
    <div>
        <InputContext.Provider value={{input, setInput, navigate}}>
        <Routes>
            <Route path="/home" element={<Home />}/>
            <Route path="/" element={<Demo />} />
        </Routes>
        </InputContext.Provider>
    </div>
  )
}

export default ContextExample