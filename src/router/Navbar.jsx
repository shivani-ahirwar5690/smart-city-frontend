import React from 'react'
import { NavLink, useNavigate } from 'react-router'

const Navbar = () => {
  const navigate = useNavigate(); 

  return (
    <div>
      <div className='flex justify-between bg-green-900 h-12 w-full p-2 text-white font-medium'>
        
        <h1>Clean City</h1>

        <div className='flex gap-6'>
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/home/features">Features</NavLink>
          <NavLink to="/home/complaints">Complaints</NavLink>
          <NavLink to="/home/contact-us">Contact Us</NavLink>
        </div>

        <div className='flex gap-3'>
          
          <button
            onClick={() => navigate("/auth/register")} 
            className='bg-gray-800 px-3 rounded'
          >
            Register
          </button>

          <button
            onClick={() => navigate("/auth/login")} 
            className='bg-gray-800 px-3 rounded'
          >
            Login
          </button>

        </div>
      </div>
    </div>
  )
}

export default Navbar;