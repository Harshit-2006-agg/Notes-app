import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between shadow-md">
      {/* <h1 className="text-xl font-bold text-yellow-400">Notes App</h1> */}

      <div className="flex space-x-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-lg font-medium ${
              isActive ? "bg-yellow-500 text-black" : "hover:text-yellow-400"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-lg font-medium ${
              isActive ? "bg-yellow-500 text-black" : "hover:text-yellow-400"
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
