import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import Header from './Header';
import landing from "../assets/planifi_landing page.png" 
import landing1 from "../assets/landing_page1.png"

const Home = () => {
  return (
    <div>
      <Header />

      <section className="content-section">
        <div className="text-section">
          <h1>Welcome to <img id='logo1' src={landing} alt="Planifi" height="50px" /></h1>
          <p>
            We provide high-quality services to help you manage your projects efficiently and effectively. Join us today and take the first step toward more organized and successful projects.
          </p>
          <Link to="/signup">
            <button className="signup-button-home">Get Started</button>
          </Link>
        </div>
        <div className="image-section">
          <img src={landing1 }alt="Landing Page Example" />
        </div>
      </section>
    </div>
  );
};

export default Home;
