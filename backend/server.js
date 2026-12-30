const express= require("express");
const cors= require("cors");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
require("dotenv").config();

const app= express();

//middleware
app.use(cors());
app.use(express.json());
app.use("/api", urlRoutes);

//test route
app.get("/", (req,res)=> {
    res.send("welcome to Linkora API!")
})

//server
const PORT =process.env.PORT || 5000;

const startServer = async() => {
    await connectDB();

app.listen(PORT, () => {
    console.log(`Linkora server running on port ${PORT}`);
});
};

startServer();