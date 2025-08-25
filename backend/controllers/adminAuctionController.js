const Auction = require("../models/Auction");


exports.getPendingAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find({ status: "pending" })
      .populate("createdBy", "username email");
    res.json(auctions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch pending auctions" });
  }
};


exports.approveAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    auction.status = "approved";
    auction.deadline = new Date(Date.now() + 2 * 60 * 60 * 1000); 
    await auction.save();

    res.json({ message: "Auction approved successfully", auction });
  } catch (err) {
    res.status(500).json({ error: "Failed to approve auction" });
  }
};


exports.rejectAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    auction.status = "rejected";
    await auction.save();

    res.json({ message: "Auction rejected successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to reject auction" });
  }
};
