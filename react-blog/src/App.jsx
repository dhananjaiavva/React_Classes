import React from 'react'
import { Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import Home from './Component/Home';
import Hollywood from './Component/Hollywood';
import Bollywood from './Component/Bollywood';
import Fitness from './Component/Fitness';
import Food from './Component/Food';

import Technology from './Component/Technology'
import Navbar from './Component/Navbar';
import Data from './Data';

const App = () => {
  return (
    <>
      <BrowserRouter>

        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bollywood" element={<Bollywood />} />
          <Route path="/hollywood" element={<Hollywood />} />
          <Route path="/fitness" element={<Fitness />} />
          <Route path="/food" element={<Food />} />
          <Route path="/technology" element={<Technology />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
