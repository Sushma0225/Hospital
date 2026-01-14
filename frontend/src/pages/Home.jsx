import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../styles/Home.css'

import About from './About'
import Departments from './Departments'
import Doctors from './Doctors'
import Gallery from './Gallery'
import Contact from './Contact'

function Home() {

  const [bgImage, setBgImage] = useState("")

  useEffect(() => {
    axios.get("http://localhost:5000/api/settings")
      .then(res => {
        setBgImage(res.data.homeBackground)
      })
      .catch(err => console.log(err))
  }, [])

  return (
    <>
      <div className="home">
        <div
          className="photo"
          style={{
            backgroundImage: `url(${bgImage})`
          }}
        >
          <div className="content">
            <h1>Welcome to the Hospital Management System</h1>
            <p>Your health, our priority.</p>
          </div>
        </div>
      </div>

      <About />
      <Departments />
      <Doctors />
      <Gallery />
      <Contact />
    </>
  )
}

export default Home
