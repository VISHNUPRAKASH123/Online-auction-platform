const mongoose=require('mongoose')
require('dotenv').config()
const express=require('express')
const cors=require('cors')
const path = require("path");

const authRoutes = require("./routes/auth");
const auctionRoutes = require("./routes/auctionRoutes");
const adminAuctionRoutes = require("./routes/adminAuctionRoutes");

const app=express();
app.use(cors())
app.use(express.json())



const env=process.env;



mongoose.connect('mongodb://localhost:27017/onlineauction')
.then(()=>{
    console.log("Connected to MongoDB")
})
.catch((err)=>console.log(err))



app.use("/auth", authRoutes);
app.use("/auctions", auctionRoutes);
app.use("/admin/auctions", adminAuctionRoutes);
app.use("/users", require("./routes/userRoutes"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));






app.listen(env.PORT, ()=>{
    console.log('server running at port',env.PORT);
});