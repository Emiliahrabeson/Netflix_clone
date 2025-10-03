import React from "react"
import Home from './Pages/Homes/Homes'
import {Routes, Route } from 'react-router-dom';
import Login from './Pages/login/login'
import Player from "./Pages/Player/Player";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/player/:id" element={<Player/>}/>
      </Routes>
      
    </>
  )
}

export default App;
