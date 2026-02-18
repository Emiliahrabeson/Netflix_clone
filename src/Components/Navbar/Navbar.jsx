import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import bell_icon from "../../assets/bell_icon.png";
import caret_icon from "../../assets/caret_icon.png";
import logo from "../../assets/logo.png";
import profile_icon from "../../assets/profile_icon.png";
import search_icon from "../../assets/search_icon.png";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("token front:", token);

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:3000/api/users/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          localStorage.removeItem("token");
          navigate("/login");
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => {
        console.log("data user", data);
        setUser(data);
      })
      .catch((err) => console.log(err));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const navref = useRef();
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navref.current.classList.add("nav-dark");
      } else {
        navref.current.classList.remove("nav-dark");
      }
    });
  });

  return (
    <div ref={navref} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="ohh" />
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#tv">TV Shows</a>
          </li>
          <li>Movies</li>
          <li>
            <a href="#popular"> New & Popular</a>
          </li>
          <li>
            <a href="#popular"> My list</a>
          </li>
          <li>Browse By Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className="search_ic" />
        <p>Children</p>
        <img src={bell_icon} alt="" className="bell_ic" />
        <div className="navbar_profile">
          <img src={profile_icon} alt="" className="profile_ic" />
          <br />
          {user && <span className="user-email">{user.email}</span>}

          <button onClick={logout} className="logout-btn">
            <img src={caret_icon} alt="" className="caret_ic" />
          </button>
          <div className="dropdown">
            <p> Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
