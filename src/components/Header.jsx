import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import "../styles/components/header.css";
import { NavLink } from "react-router-dom";

export default function Header({ bgImage, height }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="header"
      style={{ backgroundImage: `url(${bgImage})`, height: height }}
    >
      <div className="background">
        <div className="opacity">
          <nav className="navbar">
            <div className="logo">
              <NavLink to="/"><p>Hepta</p></NavLink>
            </div>
            <FontAwesomeIcon
              icon={faBars}
              className="menu-icon"
              onClick={() => setIsOpen(true)}
            />
            <ul id="sidemenu" style={{ right: isOpen ? "0" : "-100%" }}>
              <li className="hover-underline">
                <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
              </li>
              <li className="hover-underline">
                <NavLink to="/Hotel" className={({ isActive }) => (isActive ? "active" : "")}>Hotels</NavLink>
              </li>
              <li className="hover-underline">
                <NavLink to="/About" className={({ isActive }) => (isActive ? "active" : "")}>About Us</NavLink>
              </li>
              <li className="hover-underline">
                <NavLink to="/Gallery" className={({ isActive }) => (isActive ? "active" : "")}>Gallery</NavLink>
              </li>
              <li className="hover-underline">
                <NavLink to="/News" className={({ isActive }) => (isActive ? "active" : "")}>News</NavLink>
              </li>
              <li className="hover-underline">
                <NavLink to="/Contact" className={({ isActive }) => (isActive ? "active" : "")}>Contact</NavLink>
              </li>
              <FontAwesomeIcon
                icon={faXmark}
                className="close-icon"
                onClick={() => setIsOpen(false)}
              />
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
