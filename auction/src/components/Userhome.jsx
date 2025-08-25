import React, { useEffect, useState } from "react";
import "./Userhome.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import img1 from "../assets/auction1.jpg";

export default function Userhome() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bidAmount, setBidAmount] = useState({});
  const token = localStorage.getItem("token");

  const fetchAuctions = async () => {
    try {
      const res = await fetch("http://localhost:5000/auctions/live", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAuctions(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching live auctions:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  const handleBid = async (auctionId) => {
    try {
      const res = await fetch(`http://localhost:5000/auctions/bid/${auctionId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bidAmount: bidAmount[auctionId] }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to place bid");
        return;
      }

      alert("Bid placed successfully!");
      fetchAuctions();
    } catch (err) {
      console.error("Bid error:", err);
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center" }}>
        <img src={img1} alt="img1" width={1100} height={800} />
      </div>

      <h1 style={{ textAlign: "center", marginTop: "40px" }}>Live Auctions</h1>

      <div className="container text-center" style={{ margin: "50px" }}>
        <div className="row" style={{ marginTop: "50px" }}>
          {loading ? (
            <p>Loading auctions...</p>
          ) : auctions.length > 0 ? (
            auctions.map((auction) => (
              <div className="col" key={auction._id}>
                <div className="card" style={{ width: "18rem", backgroundColor: "ghostwhite" }}>
                  <img
                    src={
                      auction.image
                        ? `http://localhost:5000${auction.image}`
                        : "https://via.placeholder.com/240x180.png?text=No+Image"
                    }
                    className="card-img-top"
                    alt={auction.title}
                    height="240px"
                  />
                  <div className="card-body">
                    <h5 className="card-title">{auction.title}</h5>
                    <p className="card-text">Starting at: Rs.{auction.startingPrice}</p>
                    <p className="card-text">Current Bid: Rs.{auction.currentBid}</p>
                    <p className="card-text text-muted">
                      Ends at: {new Date(auction.deadline).toLocaleTimeString()}
                    </p>

                    <input
                      type="number"
                      className="form-control mb-2"
                      placeholder="Enter your bid"
                      value={bidAmount[auction._id] || ""}
                      onChange={(e) =>
                        setBidAmount({
                          ...bidAmount,
                          [auction._id]: e.target.value,
                        })
                      }
                    />

                    <button className="btn btn-primary" onClick={() => handleBid(auction._id)}>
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

      <Footer />
    </div>
  );
}
