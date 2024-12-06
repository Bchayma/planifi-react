
import React from "react";
import "./styles/mainprof.css"; // Custom styling
import AppBar from "../components/AppBar";
import Sidebar from "../components/Sidebar";
import EditProfile from "./EditProfile";
import { useEffect, useState } from "react";

const Header = ({ userInfo }) => {
    const [userData, setUserInfo] = useState(userInfo);
  if (!userInfo) {
    return <p>Loading profile...</p>;
  }
  const initials = `${userInfo.fname[0]}${userInfo.lname[0]}`;
    // Function to handle updating userInfo
    const updateUserInfo = (updatedUser) => {
        setUserInfo(updatedUser);  };
  return (
    <div className="app-container">
      <AppBar />
      <div className="app-content">
        <Sidebar />
        <div className="main-section">
    <div className="header-container">
      <div className="profile-section">
        {/* Profile Image */}
        <div className="profile-initials">
              {initials}
            </div>

        {/* User Info */}
        <div className="user-info">
          <h2>{`${userInfo.fname} ${userInfo.lname}`}</h2>
          
          <p>{userInfo.role}</p>
          <p>On-teak</p> {/* Update with actual organization if needed */}
        </div>

        {/* Contact Info */}
        <div className="contact-info">
          <p>
            <i className="fa fa-phone"></i> {userInfo.phone || "N/A"}
          </p>
          <p>
            <i className="fa fa-envelope"></i> {userInfo.email}
          </p>
          <p>
            <i className="fa fa-file"></i> PDT - I
          </p>
        </div>
      </div>
    </div>
    <div className="right-section">
            {userInfo && (
              <EditProfile userInfo={userInfo} updateUserInfo={updateUserInfo} />
            )}
          </div>
    </div>
    </div>
    </div>
    
  );
};

export default Header;