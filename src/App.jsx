import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./Pages/Homes/Homes";
import Login from "./Pages/login/login";
import Player from "./Pages/Player/Player";

const App = () => {
  // const nav = useNavigate();

  // useEffect(() => {
  //   onAuthStateChanged(auth, async () => {
  //     if (user) {
  //       console.log("logged in...");
  //       nav("/");
  //     } else {
  //       console.log("logged out");
  //       nav("/login");
  //     }
  //   });
  // }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </>
  );
};

export default App;
