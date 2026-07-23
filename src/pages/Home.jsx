import React from 'react'
import Navbar from '../router/Navbar'
import Footer from '../pages/Footer'

const Home = () => {
  return (
    <div className='w-full h-full '>
      <Navbar/>

      <div className='w-full h-screen relative p-1'>
        
        <img 
          src='/images/c3.png'
          className='w-full h-full object-cover'
        />

       
        <div className='absolute inset-0 flex flex-col items-center justify-center '>
          <h1 className='text-white text-3xl font-bold max-w-2xl p-4 rounded'>Smart City Issue Reporting System</h1>
         <p className='text-white text-lg max-w-2xl p-4 rounded'>
           Smart City Reporting System is a digital platform that helps citizens 
           report local issues like road damage, garbage, and water leakage. 
           Users can upload images and track complaint status in real-time 
           for faster resolution.
        </p>
        </div>
    </div>
   <div className="flex p-2 mt-5">
  
  <div className="w-1/2">
    <img
      src="/images/c4.png"
      alt=""
      className="w-full h-[500px] object-cover rounded-xl"
    />
  </div>

  <div className="w-1/2 flex items-center p-6">
    <p className="text-gray-700">
      This image represents a severely damaged road with multiple potholes, which is a common issue in many cities. Such road conditions can lead to accidents, vehicle damage, and traffic delays, creating inconvenience for daily commuters. Poor road maintenance also reflects gaps in communication between citizens and municipal authorities.
      In a Smart City Issue Reporting System, users can easily capture and upload images like this to report road damage in real time. The system allows users to provide location details and descriptions, enabling authorities to quickly identify the problem area and take necessary action. This improves response time, enhances transparency, and ensures better urban infrastructure management.
      By digitizing the complaint process, the system helps bridge the gap between citizens and government bodies, making cities safer and more efficient.
    </p>
  </div>

</div>
<div className="flex p-2">

  <div className="w-1/2 flex items-center p-6">
    <p className="text-gray-700">
     This image shows a damaged street light that is not functioning properly. Faulty street lighting is a serious urban issue as it reduces visibility at night and increases the risk of accidents, theft, and unsafe conditions for pedestrians.
     In a Smart City Issue Reporting System, citizens can report such problems by uploading images along with location details. This allows authorities to quickly identify the exact location of the faulty street light and take timely action. Proper street lighting is essential for ensuring safety, security, and smooth movement in urban areas.
     By using this system, complaints can be tracked in real time, ensuring transparency and faster resolution of public issues.
    </p>
  </div>
   <div className="w-1/2">
    <img
      src="/images/c5.jpg"
      alt=""
      className="w-full h-[500px] object-cover rounded-xl"
    />
  </div>

</div>
<div className="flex p-2">

  <div className="w-1/2">
    <img
      src="/images/c6.jpg"
      alt=""
      className="w-full h-[500px] object-cover rounded-xl"
    />
  </div>

  <div className="w-1/2 flex items-center p-6">
    <p className="text-gray-700">
     This image shows a damaged water pipeline leaking heavily into the surrounding area. Water leakage is a serious urban issue as it leads to wastage of clean water, road damage, and potential disruption in water supply for nearby residents. Continuous leakage can also weaken infrastructure and create muddy, unsafe conditions for pedestrians and vehicles.
     In a Smart City Issue Reporting System, citizens can report such problems by uploading images and providing location details. This helps authorities quickly detect the source of leakage and take immediate repair actions. Timely reporting and resolution of water pipeline issues can significantly reduce water loss and improve overall city management.
    The system ensures transparency by allowing users to track the status of their complaint, leading to faster and more efficient problem resolution.
    </p>
  </div>

</div>
<div className="flex p-2">

  <div className="w-1/2 flex items-center p-6">
    <p className="text-gray-700">
     This image shows garbage and plastic waste scattered along the roadside, indicating poor waste management and lack of cleanliness in the area. Improper disposal of waste not only affects the visual appearance of the city but also leads to environmental pollution, health hazards, and blockage of drainage systems.
     In a Smart City Issue Reporting System, citizens can report such sanitation problems by uploading images and location details. This enables municipal authorities to identify unclean areas and take timely actions such as waste collection and cleaning. Efficient reporting helps maintain hygiene, improves public health, and creates a cleaner urban environment.
     By using digital reporting, the system ensures accountability and faster resolution of cleanliness-related issues.
    </p>
  </div>
  <div className="w-1/2">
    <img
      src="/images/c7.avif"
      alt=""
      className="w-full h-[500px] object-cover rounded-xl"
    />
  </div>

</div>
<Footer/>
    </div>
  )
}

export default Home