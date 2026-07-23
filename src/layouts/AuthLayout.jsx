import React from 'react'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
  
    <div className='flex gap-40 items-center min-h-screen bg-gray-100 p-5'>
    
        
 <img
  src="/images/smart.png"
  alt=""
  style={{ width: "600px" }}
  className='h-screen'
/>
        <Outlet/>
      
    </div>
  )
}

export default AuthLayout
