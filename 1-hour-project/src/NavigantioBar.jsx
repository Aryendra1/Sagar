import React from "react";

const NavigantioBar = () => {
  return (
    <header className="navbar-container">
      <div className="brand">CHRONOS</div>
      <ul className="nav-list">
        <li className="nav-item">Collect</li>
        <li className="nav-item">Location</li>
        <li className="nav-item">About</li>
        <li className="nav-item">Contact</li>
      </ul>
      <button className="login-btn">Login</button>
    </header>
  );
};

export default NavigantioBar;
