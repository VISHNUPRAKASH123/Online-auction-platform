const Auction = require("../models/Auction");


exports.createAuction = async (req, res) => {
  try {
    const { title, description, startingPrice } = req.body;

    const auction = new Auction({
      title,
      description,
      startingPrice,    
      currentBid: startingPrice,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      createdBy: req.user.id,
      status: "pending", 
    });

    await auction.save();
    res.json({ message: "Auction submitted for approval", auction });
  } catch (err) {
    console.error("Auction create error:", err);
    res.status(500).json({ error: "Failed to create auction" });
  }
};


exports.approveAuction = async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction) return res.status(404).json({ error: "Auction not found" });

    auction.status = "approved";
    auction.deadline = new Date(Date.now() + 2 * 60 * 60 * 1000); 
    await auction.save();

    res.json({ message: "Auction approved", auction });
  } catch (err) {
    res.status(500).json({ error: "Failed to approve auction" });
  }
};



exports.getLiveAuctions = async (req, res) => {
  try {
    const userId = req.user?.id;
    

    const query = { 
      status: "approved",
      deadline: { $gt: new Date() }
    };

    if (userId) query.createdBy = { $ne: userId };

   

    const auctions = await Auction.find(query)
      .sort({ deadline: 1 })
      .populate("createdBy", "username email");


    res.json(auctions);
  } catch (err) {
    console.error("Live auctions error:", err);
    res.status(500).json({ message: "Error fetching auctions", error: err.message });
  }
};





exports.placeBid = async (req, res) => {
  try {
    const { bidAmount } = req.body;
    const auction = await Auction.findById(req.params.id);

    if (!auction) return res.status(404).json({ error: "Auction not found" });
    if (auction.status !== "approved") {
      return res.status(400).json({ error: "Auction is not live" });
    }
    if (!auction.deadline || new Date() > new Date(auction.deadline)) {
      return res.status(400).json({ error: "Auction has ended" });
    }
    if (String(auction.createdBy) === String(req.user.id)) {
      return res.status(400).json({ error: "You cannot bid on your own auction" });
    }
    if (bidAmount <= auction.currentBid) {
      return res.status(400).json({ error: "Bid must be higher than current bid" });
    }

    auction.currentBid = bidAmount;
    auction.highestBidder = req.user.id;
    await auction.save();

    res.json({ message: "Bid placed successfully", auction });
  } catch (err) {
    res.status(500).json({ error: "Failed to place bid" });
  }
};



exports.getWinners = async (req, res) => {
  try {
    const now = new Date();

    const endedAuctions = await Auction.find({
      status: "approved",
      deadline: { $lt: now },
      highestBidder: { $ne: null }
    })
      .populate("highestBidder", "username email")
      .populate("createdBy", "username email")  
      .sort({ deadline: -1 });

    const winners = endedAuctions.map((auction) => ({
      auctionId: auction._id,
      title: auction.title,
      image: auction.image,
      winner: auction.highestBidder
        ? {
            username: auction.highestBidder.username,
            email: auction.highestBidder.email,
            amount: auction.currentBid,
          }
        : null,
      seller: auction.createdBy   //  send seller to frontend
        ? {
            username: auction.createdBy.username,
            email: auction.createdBy.email,
          }
        : null,
    }));

    res.json(winners);
  } catch (err) {
    console.error("Winners error:", err);
    res
      .status(500)
      .json({ message: "Error fetching winners", error: err.message });
  }
};
