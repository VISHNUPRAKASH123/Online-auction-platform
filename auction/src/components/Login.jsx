import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from "../components/Nav";
import Footer from "./Footer";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");   
  const [isSuccess, setIsSuccess] = useState(false); 

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); 

    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      console.log("Login response:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("username", res.data.user.username);
      localStorage.setItem("email", res.data.user.email);

      setIsSuccess(true);
      setMessage("Login successful");

      
      setTimeout(() => {
        if (res.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/userhome");
        }
      }, 1000);

    } catch (err) {
      setIsSuccess(false);
      setMessage(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div>
      <Nav />
      <div className="Logindiv">
        <div className="Logindiv1">
          <div className="Logindiv2">
            <form onSubmit={handleSubmit}>
              <h1 style={{ textAlign: "center" }}>Login</h1>
              <br />

              <label htmlFor="email">Email:</label>
              <br />
              <input
                type="text"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                style={{ width: "100%", height: "50px" }}
                required
              />
              <br /><br />

              <label htmlFor="password">Password:</label>
              <br />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={{ width: "100%", height: "50px" }}
                required
              />
              <br /><br />

              <label>
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />{" "}
                Show password
              </label>
              <br /><br />

              <button type="submit" className="Loginbtn">
                SIGN IN
              </button>

              
              {message && (
                <p style={{ textAlign: "center", color: isSuccess ? "green" : "red", marginTop: "10px" }}>
                  {message}
                </p>
              )}

              <div className="Logindiv3">
                <br />
                <label>
                  Don’t have an account?{" "}
                  <Link className="Logina" to="/register">Sign up</Link>
                </label>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
