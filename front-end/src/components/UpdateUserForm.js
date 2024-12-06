import React, { useState } from "react";
import axios from "axios";
import "./styles/UserForm.css"; // Shared CSS file for styling

const UpdateUserForm = ({ user, onUserUpdated }) => {
  const [formData, setFormData] = useState(user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/update_user/${formData.email}`, formData) // Use `email` as the identifier
      .then((response) => onUserUpdated(response.data))
      .catch((error) => console.error("Error updating user:", error));
  };

  return (
    <div className="user-form-container">
      <h2>Update User</h2>
      <form className="user-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fname">First Name</label>
          <input
            id="fname"
            name="fname"
            placeholder="Enter First Name"
            value={formData.fname || ""}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="lname">Last Name</label>
          <input
            id="lname"
            name="lname"
            placeholder="Enter Last Name"
            value={formData.lname || ""}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email || ""}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone || ""}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            value={formData.role || ""}
            onChange={handleChange}
            required
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button type="submit">Update User</button>
      </form>
    </div>
  );
};

export default UpdateUserForm;