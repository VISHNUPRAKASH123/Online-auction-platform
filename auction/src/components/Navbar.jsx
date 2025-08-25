import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary title">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <h1
            style={{
              color: "white",
              fontFamily: "revert",
              textShadow: "4px 1px 2px darkblue",
            }}
          >
            MyAuctioner
          </h1>
        </a>
        <div className="collapse navbar-collapse" id="navbarSupportedContent" style={{marginLeft:"350px"}}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/userhome">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/winners">
                Winners
              </Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#pro">
                Auction
              </a>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/create">
                Create Auction
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Profile
              </a>
              <ul className="dropdown-menu">
                <li className="dropdown-item">
                  <strong>Username:</strong> {localStorage.getItem("username")}
                </li>
                <li className="dropdown-item">
                  <strong>Email:</strong> {localStorage.getItem("email")}
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Logout
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
