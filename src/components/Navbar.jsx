import React from 'react'
import Typewriter from 'typewriter-effect'
import Profile from "../assets/s.png";


function Navbar() {
  return (
  <div className='bg-red-800 max-h-screen'>

      <Typewriter
        options={{
          strings:[
            "softwere developer",
            "coder",
            "MERN Stack Developer"

          ],
          autoStart:true,
          loop:true,
          delay:200,
          deleteSpeed:75,

          
        }}
      />
        
       


        {/* <div className='bg-red-900 size-60 relative '>
        <div className='size-12 bg-blue-300 absolute bottom-0 right-0'></div>
        <div className='size-12 bg-green-300 absolute bottom-0 left-0'></div>
        <div className='size-12 bg-pink-300 absolute top-0 right-0'></div>
        <div className='size-12 bg-yellow-300 absolute top-0 left-0'></div>
        </div>

        <div className='bg-yellow-500 size-60 relative'>
          

          <div className='size-30 bg-red-700 inset-[50px] absolute'>
            <h1>Hello</h1>
          </div>

        </div>
        <div className='bg-blue-500 size-60'>


        </div> */}

        {/* <div className='bg-red-500'>
          <ul className='flex justify-end text-white space-x-6 p-4'>
            <li>Home</li>
            <li>about</li>
            <li>contact</li>
            <li>skills</li>
            <li>experience</li>
          </ul>
        </div>

        <div className='bg-amber-900 container mx-auto '>
           <p>Great Things,Take Time</p>
        </div>
       */}

       {/* <div className='bg-sky-950 size-full flex flex-wrap gap-4 content-start'>

        <div className="bg-red-300 size-20"></div>
        <div className="bg-blue-300 size-20"></div>
        <div className="bg-green-300 size-20"></div>
        <div className="bg-gray-300 size-20"></div>
        <div className="bg-yellow-300 size-20"></div>
        <div className="bg-amber-300 size-20"></div>
        <div className="bg-orange-300 size-20"></div>
        <div className="bg-red-900 size-20"></div>
        <div className="bg-blue-900 size-20"></div>
        <div className="bg-blue-500 size-20"></div>

       </div> */}

       <img className='w-60 rounded-full' src={Profile}/>
        
    </div>
  )
}

export default Navbar