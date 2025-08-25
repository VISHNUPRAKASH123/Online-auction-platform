const express = require("express");
const { auth, isAdmin } = require("../middleware/auth");
const {
  getPendingAuctions,
  approveAuction,
  rejectAuction,
} = require("../controllers/adminAuctionController");

const router = express.Router();


router.get("/pending", auth, isAdmin, getPendingAuctions);
router.post("/approve/:id", auth, isAdmin, approveAuction);
router.post("/reject/:id", auth, isAdmin, rejectAuction);

module.exports = router;
