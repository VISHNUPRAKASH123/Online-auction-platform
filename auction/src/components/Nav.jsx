import React from "react";
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary title">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <h1
            style={{
              color: "white",
              fontFamily: "revert",
              textShadow: "4px 1px 2px darkblue",
            }}
          >
            MyAuctioner
          </h1>
        </Link>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 len">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/#pro">Auction</a>
            </li>
            
            <li className="nav-item">
              <Link className="nav-link" to="/login">Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
