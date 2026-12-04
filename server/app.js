require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const path = require("path");

async function start() {
  try {
    await mongoose.connect(process.env.URI);
  } catch (err) {
    console.log(`Could not connect to the database: ${err.message}`);
    process.exit(1);
  }
}
start();

const PORT = process.env.PORT;
const CLIENT_URI = process.env.CLIENT_URI;
const app = express();

app.use(
  cors({
    credentials: true,
    origin: [CLIENT_URI],
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/users", require("./routes/userRoutes"));
app.use("/images", require("./routes/imageRoutes"));
app.use("/photos", express.static(path.join(__dirname, "images")));
app.use("/profile", express.static(path.join(__dirname, "pics")));

mongoose.connection.on("open", function () {
  console.log("connected to DB");
  app.listen(PORT, function () {
    console.log(`server running on port ${PORT}`);
  });
});
