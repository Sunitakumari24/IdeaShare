require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect to database (optional for now)
connectDB().catch(err => {
  console.log('⚠️  MongoDB not connected. Some features may not work.');
  console.log('Please setup MongoDB Atlas or local MongoDB to use full features.');
});

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/ideas", require("./routes/idea"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
