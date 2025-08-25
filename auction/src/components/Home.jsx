import React, { useEffect, useState } from 'react';
import './Home.css';
import { Link, useNavigate } from "react-router-dom";
import auction1 from '../assets/auction3.jpg';
import auction2 from '../assets/auction4.jpeg';
import auction4 from '../assets/auction2.jpg';

export default function Home() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/auctions/live")
      .then(res => res.json())
      .then(data => {
        setAuctions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching live auctions:", err);
        setLoading(false);
      });
  }, []);

  
  const handlePlaceBid = () => {
    navigate("/login");
  };

  return (
    <div>
      
      
      <nav className="navbar navbar-expand-lg bg-body-tertiary title">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <h1 style={{ color: "white", fontFamily: "revert", textShadow: "4px 1px 2px darkblue" }}>MyAuctioner</h1>
          </a>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 len">
              <li className="nav-item"><a className="nav-link active" href='#hom'>Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#pro">Auction</a></li>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
            </ul>
          </div>
        </div>
      </nav>
      
      <div id="hom">
      <div id="carouselExample" className="carousel slide" style={{ margin: "20px" }}>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={auction1} className="d-block mx-auto" alt="auction1" style={{ width: "1300px", height: "600px" }} />
          </div>
          <div className="carousel-item">
            <img src={auction4} className="d-block mx-auto" alt="auction2" style={{ width: "1300px", height: "600px" }} />
          </div>
          <div className="carousel-item">
            <img src={auction2} className="d-block mx-auto" alt="auction3" style={{ width: "1300px", height: "600px" }} />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      </div>
      
      <h1 id="pro" style={{ margin: "50px", textAlign: "center" }}>Live Auction</h1>
      <div className="container text-center" style={{ margin: "50px" }}>
        <div className="row" style={{ marginTop: "50px" }}>
          {loading ? (
            <p>Loading auctions...</p>
          ) : auctions.length > 0 ? (
            auctions.map((auction) => (
              <div className="col" key={auction._id}>
                <div className="card" style={{ width: "18rem" }}>
                  <img
                    src={auction.image ? `http://localhost:5000${auction.image}` : "https://via.placeholder.com/240x180.png?text=No+Image"}
                    className="card-img-top"
                    alt={auction.title}
                    height="240px"
                  />
                  <div className="card-body">
                    <h5 className="card-title">{auction.title}</h5>
                    <p className="card-text">Starting at: Rs.{auction.startingPrice}</p>
                    <p className="card-text">Current Bid: Rs.{auction.currentBid}</p>
                   

                    <p className="card-text text-danger">
                      Ends: {new Date(auction.deadline).toLocaleString()}
                    </p>
                    <button
                      className="btn btn-primary"
                      onClick={handlePlaceBid}
                    >
                      Place Bid
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No live auctions available right now.</p>
          )}
        </div>
      </div>

      <footer className="ft">
        <hr />
        <p className="p1">© 2025 E_Auction. All rights reserved.</p>
        <p className="p1">Email: eas123@example.com</p>
      </footer>
    </div>
  );
}
