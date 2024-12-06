import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from "../assets/logo_planifi copie.png"

const Header = () => {
  return (
    <header className="header">
      <div className="container flex">
        <div className="logo">
          <img src={logo} alt="Planifi Logo" height="20px" />
        </div>
        <div className="navbar-buttons">
          <Link to="/SignIn">
            <button className="signin-button">Sign In</button>
          </Link>
          <Link to="/SignUp">
            <button className="signup-button">Sign Up</button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
