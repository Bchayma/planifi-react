import React, { useState } from 'react';
import './styles/EditProfile.css'; // Ensure you create a corresponding CSS file for styling

const EditProfile = ({ userInfo, updateUserInfo }) => {
  const [formData, setFormData] = useState({
    fname: userInfo?.fname || '', // Default values from userInfo
    lname: userInfo?.lname || '',
    email: userInfo?.email || '',
    phone: userInfo?.phone || '',
  
  });
  const [showPopup, setShowPopup] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    console.log("Form Data before save:", formData); // Log formData to verify it's correct
    
    try {
      const response = await fetch(`http://localhost:3000/users/${userInfo._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // Send updated form data to backend
      });

      if (!response.ok) {
        throw new Error('Failed to save profile');
      }

      const updatedUser = await response.json();
      console.log('Profile saved:', updatedUser);
      setShowPopup(true);

      setTimeout(() => setShowPopup(false), 3000);
      // Update the parent component (App.js) with the updated data
      updateUserInfo(updatedUser);  // Assuming this function is passed as a prop to EditProfile

    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  return (
    <div className="edit-profile-container">
      <h2>Edit Profile</h2>
      <form className="edit-profile-form">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="fname" // Backend field name: fname
              value={formData.fname}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lname" // Backend field name: lname
              value={formData.lname}
              onChange={handleChange}
            />
          </div>
        </div>
  
        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>
  
       

        <div className="form-row">
          <div className="form-group full-width">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
        </div>
  
        <button type="button" onClick={handleSave}>
          Save
        </button>
      </form>
      {showPopup && (
        <div className="popup">
          <p> Changes Saved! </p>
        </div>
      )}
    </div>
  );
};

export default EditProfile;