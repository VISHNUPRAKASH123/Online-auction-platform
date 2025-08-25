const express = require("express");
const { auth, isAdmin } = require("../middleware/auth");
const { getAllUsers, deleteUser } = require("../controllers/userController");

const router = express.Router();

router.get("/all", auth, isAdmin, getAllUsers);
router.delete("/delete/:id", auth, isAdmin, deleteUser);

module.exports = router;
