import React from 'react'

const Features = () => {
  return (
    <div>
      <div className='flex justify-between '>
        <div className='h-screen w-40 bg-amber-500'> 
         <h1 className='p-2 text-white font-medium'>User Profile</h1> 
        </div>
        <div>
          <button className='bg-amber-500 px-3 py-2 rounded-xl text-white font-medium'>Logout</button>
        </div>
        
      </div>
     
    </div>
  )
}

export default Features
