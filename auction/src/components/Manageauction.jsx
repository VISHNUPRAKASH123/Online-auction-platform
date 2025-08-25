import React, { useEffect, useState } from "react";
import axios from "axios";
import ph from '../assets/titan.jpg';

export default function ManageAuctions() {
  const [pendingAuctions, setPendingAuctions] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPendingAuctions();
  }, []);

  const fetchPendingAuctions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/auctions/pending", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPendingAuctions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.post(`http://localhost:5000/admin/auctions/approve/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPendingAuctions();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.post(`http://localhost:5000/admin/auctions/reject/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchPendingAuctions();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ margin: "30px auto", width: "95%" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Manage Pending Auctions</h2>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Description</th>
            <th>Starting Price</th>
            <th>Created By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pendingAuctions.length > 0 ? (
            pendingAuctions.map((auction) => (
              <tr key={auction._id}>
                <td>
                  <img
                    src={auction.image ? `http://localhost:5000${auction.image}` : ph}
                    alt={auction.title}
                    height="80"
                  />
                </td>
                <td>{auction.title}</td>
                <td>{auction.description}</td>
                <td>Rs. {auction.startingPrice}</td>
                <td>{auction.createdBy?.username || "Unknown"}</td>
                <td>
                  <button
                    className="btn btn-success me-2"
                    onClick={() => handleApprove(auction._id)}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleReject(auction._id)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No pending auctions
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
