import { useState } from 'react'
import reactLogo from './assets/react.svg'
import arrow from "./assets/arrow.png";

import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header.jsx'
import Footer from './Footer.jsx'


function App() {
  

  return (
    <>
     HII THERE, THIS IS MY FIRST REACT APP...
     <img
        src={arrow}
        alt="Right arrow icon"
        style={{
          width: "90px",        // size
          height: "60px",       // height
          position: "absolute", // allow moving
          top: "300px" ,    // distance from top
          right: "500px" //distance from right
        }}
      />

     <br></br>
     <Header/>
     <br></br>
     <Footer/>
    </>
  )
}

export default App
