import React from "react";
import "./Footer.css";
import facebook from "./facebook.png";
import instagram from "./instagram.png";
import twiter from "./twiter.png";
import youtube from "./youtube.png";

const Footer = () => {
  return (
    <div className="footer" id="tv">
      <div className="icones">
        <img src={facebook} alt="" />
        <img src={instagram} alt="" />
        <img src={twiter} alt="" />
        <img src={youtube} alt="" />
      </div>

      <ul>
        <li>Audio Descrption</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notice</li>
        <li>Cookies Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>

      <p className="Cop">c 1997-2023 Netflix,Inc</p>
    </div>
  );
};

export default Footer;
