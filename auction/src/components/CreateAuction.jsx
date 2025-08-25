import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CreateAuction() {
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startingPrice: "",
    image: null,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("You must be logged in to create an auction");
      return;
    }

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("startingPrice", formData.startingPrice);
      if (formData.image) data.append("image", formData.image);

      await axios.post("http://localhost:5000/auctions/create", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Auction submitted and pending admin approval!");
      setFormData({
        title: "",
        description: "",
        startingPrice: "",
        image: null,
      });
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to create auction");
    }
  };

  return (
    <div>
    <Navbar />
    <div style={{ margin: "30px auto", width: "50%" }}>
      <h2 style={{marginTop:"60px",textAlign:"center"}}>Create Auction</h2><br />
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Auction Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="form-control mb-2"
        />
        <textarea
          name="description"
          placeholder="Auction Description"
          value={formData.description}
          onChange={handleChange}
          required
          className="form-control mb-2"
        />
        <input
          type="number"
          name="startingPrice"
          placeholder="Starting Price"
          value={formData.startingPrice}
          onChange={handleChange}
          required
          className="form-control mb-2"
        />
        <input
          type="file"
          name="image"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <button className="btn btn-primary" type="submit">
          Create Auction
        </button>
      </form>
      {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
    </div>
    <br /><br />
    <Footer />
    </div>
  );
}
