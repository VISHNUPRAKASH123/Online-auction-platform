import React, { useEffect, useState } from "react";


export default function AdminWinners() {
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchWinners = async () => {
      try {
        const res = await fetch("http://localhost:5000/auctions/winners", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setWinners(Array.isArray(data) ? data : []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching winners:", err);
        setLoading(false);
      }
    };

    fetchWinners();
  }, [token]);

  return (
    <div>
      
      <div className="container text-center" style={{ margin: "50px" }}>
        <h1>Auction Winners</h1>
        {loading ? (
          <p>Loading winners...</p>
        ) : winners.length > 0 ? (
          <div className="row" style={{ marginTop: "30px" }}>
            {winners.map((w) => (
              <div className="col" key={w.auctionId}>
                <div
                  className="card"
                  style={{ width: "18rem", backgroundColor: "lavender" }}
                >
                  <img
                    src={
                      w.image
                        ? `http://localhost:5000${w.image}`
                        : "https://via.placeholder.com/300x200.png?text=No+Image"
                    }
                    className="card-img-top"
                    alt={w.title}
                    height="200px"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{w.title}</h5>
                    {w.winner ? (
                      <>
                        <p>
                          Winner: <b>{w.winner.username}</b>
                        </p>
                        <p>Email: {w.winner.email}</p>
                        <p>Winning Bid: Rs.{w.winner.amount}</p>

                        {/* Extra details only for admin */}
                        
                        <p>Seller: {w.seller?.username || "Unknown"}</p>
                      </>
                    ) : (
                      <p>No bids placed</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No winners yet.</p>
        )}
      </div>
      
    </div>
  );
}
