const express = require("express");
const multer = require("multer");
const { auth } = require("../middleware/auth");
const {
  createAuction,
  getLiveAuctions,
  placeBid,
  getWinners,
} = require("../controllers/auctionController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });


router.post("/create", auth, upload.single("image"), createAuction);
router.get("/live", getLiveAuctions);
router.post("/bid/:id", auth, placeBid);
// router.get("/winners", auctionController.getWinners);
router.get("/winners", getWinners);



module.exports = router;
