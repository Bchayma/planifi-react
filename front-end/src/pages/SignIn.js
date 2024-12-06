import React, { useState } from 'react';
import axios from 'axios';
import "./SignINUP.css"
import logo from "../assets/Logo_planifi.png"

const SignIn = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (email, password) => {
    try {
      const response = await axios.post('/signin', { email, password });

      if (response.data.success) {
        // Redirect based on the role
        const redirectUrl = response.data.redirect; // Redirect URL based on user's role (admin or user)
        if (redirectUrl) {
          window.location.href = redirectUrl;  // Perform the redirect
        }
      } else {
        // Handle error
        setError(response.data.message);  // Set error message to display
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please try again.');  // Show error message
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/signin', formData);
      setSuccess(response.data.message);  // Show success message
      setError('');  // Clear any previous error

      // Redirect based on the role (use the redirect URL provided by the backend)
      if (response.data.success) {
        const redirectUrl = response.data.redirect;
        if (redirectUrl) {
          window.location.href = redirectUrl;  // Perform the redirect to the correct dashboard
        }
      }
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Login failed, please try again');
    }
  };

  return (
    <div className='content shadow-lg' id='content'>
      <div className='form-section'>
        <form id='form' onSubmit={handleSubmit}>
          <div className="header-text mb-4">
            <h1>Sign in</h1>
          </div>
          {error && <p className="text-danger">{error}</p>}
          {success && <p className="text-success">{success}</p>}
          <div className='input-group mb-3 text-end'>
            <input
              type='email'
              name='email'
              placeholder='Email'
              value={formData.email}
              onChange={handleChange}
              className='form-control form-control-lg bg-light fs-6'
              required
            />
          </div>
          <div className='input-group mb-3'>
            <input
              type='password'
              name='password'
              placeholder='Password'
              value={formData.password}
              onChange={handleChange}
              className='form-control form-control-lg bg-light fs-6'
              required
            />
          </div>
          <div className="input-group mb-5 d-flex justify-content-between">
            <div className='form-check'>
              <input type='checkbox' className='form-check-input' />
              <label htmlFor='formcheck' className='form-check-label text-secondary'><small>Remember me</small></label>
            </div>
            <div className='forgot'>
              <small>
                <a href='#'>Forgot password?</a>
              </small>
            </div>
          </div>
          <div className="input-group mb-3">
            <button type='submit' className='btn border-white text-white w-100 fs-6'>Login</button>
          </div>
          <div align='center' className='forgot'>
            <small>
              <p>Don't have an account? <a href='/SignUp'>Sign Up</a></p>
            </small>
          </div>
        </form>
      </div>
      
      {/* Logo Section */}
      <div className='logo-section1'>
        <div className='section-content'>
          <img src={logo} alt='logo' className='logo-image' />
        </div>
      </div>
    </div>
  );
};

export default SignIn;
