import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Footer from './Footer'
import Landing from './Landing'
import Second from './Second'
import './App.css'
import { Route, Routes } from "react-router-dom"


function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="second" element={<Second />} />
      </Routes>
    <Footer />
    </>
  )
}

export default App
