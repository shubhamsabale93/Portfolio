import React from 'react'
import AboutImg from "../assets/45.png"

function About() {
  return (

  <div className='bg-gray-900'>
    <div className=' text-center'>
      <h1 className='text-5xl text-white font-bold leading-tight mb-4 '>About <span className='text-cyan-400 font-bold'>Myself</span></h1>
      <p className='text-white mx-[120px]'>Full-Stack Developer (MERN) with hands-on experience in designing scalable web applications, REST APIs, and 
responsive UIs. Skilled in MongoDB, Express.js, React.js, and Node.js with strong knowledge of data structures and problem
solving. Experienced in deploying projects on Vercel, Render, and cloud platforms</p>
    </div>

    <div className=' relative flex items-center justify-between'>
      <div>
        <img src={AboutImg} className='w-30'/>
      </div>
      <div></div>
    </div>
    </div>
  )
}

export default About