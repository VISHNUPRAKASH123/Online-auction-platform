import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';
import Nav from "../components/Nav"
import Footer from './Footer';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  });

  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // live validation state
  const [passwordMatch, setPasswordMatch] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      
      if (name === "password" || name === "confirmPassword") {
        setPasswordMatch(updated.password === updated.confirmPassword);
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!passwordMatch) {
      setMessage("Passwords do not match");
      setIsSuccess(false);
      return;
    }

    try {
      const { confirmPassword, ...dataToSend } = formData;
      const res = await axios.post('http://localhost:5000/auth/register', dataToSend);
      setMessage(res.data.message);
      setIsSuccess(true);
      setFormData({ username: '', email: '', password: '', confirmPassword: '', role: 'user' });
      setPasswordMatch(true);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Registration failed');
      setIsSuccess(false);
    }
  };

  return (
    <div>
      <Nav />
      <div className="Regdiv">
        <div className="Regdiv1">
          <div className="Regdiv2">
            <form onSubmit={handleSubmit}>
              <h1 style={{ textAlign: "center" }}>Registration</h1>
              <br />

              <label>Name:</label>
              <br />
              <input
                type="text"
                name="username"
                placeholder="Enter Username"
                value={formData.username}
                onChange={handleChange}
                required
                style={{ width: "100%", height: "50px" }}
              />
              <br /><br />

              <label>Email:</label>
              <br />
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: "100%", height: "50px" }}
              />
              <br /><br />

              <label>Password:</label>
              <br />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{ width: "100%", height: "50px" }}
              />
              <br /><br />

              <label>Confirm Password:</label>
              <br />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                style={{ width: "100%", height: "50px" }}
              />
              
              {!passwordMatch && formData.confirmPassword && (
                <p style={{ color: "red", fontSize: "14px" }}>Passwords do not match</p>
              )}
              {passwordMatch && formData.confirmPassword && (
                <p style={{ color: "green", fontSize: "14px" }}>Passwords match</p>
              )}
              <br />

              <div className="parent">
                <input type="submit" value="Register" className="Regbtn" />&nbsp;
                <input
                  type="reset"
                  value="Clear"
                  className="Regbtn"
                  onClick={() => {
                    setFormData({ username: '', email: '', password: '', confirmPassword: '', role: 'user' });
                    setPasswordMatch(true);
                  }}
                />
              </div>
              <br /><br />

              {message && (
                <p style={{ textAlign: "center", color: isSuccess ? "green" : "red" }}>
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
