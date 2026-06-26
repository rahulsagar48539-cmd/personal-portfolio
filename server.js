const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log(err));

// Routes
app.use("/projects", require("./routes/projectRoutes"));

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on Port ${PORT}`);
});