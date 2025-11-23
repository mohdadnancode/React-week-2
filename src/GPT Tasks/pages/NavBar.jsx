import React from 'react'
import { NavLink} from 'react-router-dom'

function NavBar() {



  return (
    <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px"
    }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
    </div>
  )
}

export default NavBar