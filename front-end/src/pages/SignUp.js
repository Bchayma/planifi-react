import React, { useState } from 'react';
import axios from 'axios';
import logo from "../assets/Logo_planifi.png"

const SignUp = () => {
  const [formData, setFormData] = useState({
    role: 'admin',
    fname: '',
    lname: '',
    email: '',
    password: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = `${formData.fname} ${formData.lname}`;
    const data = { ...formData, name: fullName };  // Combines fname and lname into a full name
    
    console.log('Sending data to server:', data);  // Log form data
  
    try {
      const response = await axios.post('http://localhost:8000/api/signup', data);
      setSuccess(response.data.message || 'User registered successfully');
      setError('');
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };
  

  return (
    <div className='content shadow-lg' id='content'>
      <div className='form-section'>
        <form id='form' onSubmit={handleSubmit}>
          <div className="header-text mb-4">
            <h1>Sign up</h1>
          </div>
          {error && <p className="text-danger">{error}</p>}
          {success && <p className="text-success">{success}</p>}
          
          <div className='input-group mb-3'>
            <select
              style={{ color: '#000A' }}
              className='form-control form-control-lg select'
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="admin">Admin</option>
              <option value="emp">Employé</option>
            </select>
          </div>
          
          <div className='input-group mb-3 fn'>
            <input
              type="text"
              name="fname"
              placeholder='First Name'
              className='form-control form-control-lg'
              value={formData.fname}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className='input-group mb-3 fn'>
            <input
              type="text"
              name="lname"
              placeholder='Last Name'
              className='form-control form-control-lg'
              value={formData.lname}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className='input-group mb-3'>
            <input
              type="email"
              name="email"
              placeholder='E-mail Address'
              className='form-control form-control-lg email'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className='input-group mb-3'>
            <input
              type="password"
              name="password"
              placeholder='Password'
              className='form-control form-control-lg password'
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className='input-group mb-3 fn'>
            <input
              type="tel"
              name="phone"
              placeholder='+216 -- --- ---'
              className='form-control form-control-lg'
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group mb-3">
            <button type="submit" className='btn border-white text-white w-100 fs-6'>Next</button>
          </div>
          
          <div align='center' className='forgot'>
            <small>
              <p>Already have an account? <a href='/signin'>Sign In</a></p>
            </small>
          </div>
        </form>
      </div>
  
      <div className='logo-section1'>
        <div className='section-content'>
          <img src={logo} alt='logo' className='logo-image' />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
