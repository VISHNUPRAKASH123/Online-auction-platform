import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./Adminhome.css";

export default function AdminLayout() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary admtitle">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <h1 style={{ color: "white", fontFamily:"revert", textShadow: "3px 1px 2px darkblue",fontSize:"50px"}}>
              MyAuctioner
            </h1>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/admin">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/user-management">Users</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/winners">Winners</Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link" to="/admin/manage-auctions">Manage Auctions</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">Logout</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      
      <div style={{ minHeight: "80vh", padding: "20px" }}>
        <Outlet />
      </div>

      
      <footer className="admft">
        <hr />
        <p className="p1">© 2025 E_Auction. All rights reserved.</p>
        <p className="p1">Email: eas123@example.com</p>
      </footer>
    </div>
  );
}
