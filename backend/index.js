const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const bookRoutes = require("./routes/bookRoutes");

const app = express();

app.use(express.json());

app.use("/books", bookRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("MongoDB Connected");

  app.listen(process.env.PORT, () => {
    console.log("Server running on port 5000");
  });

})
.catch((error) => {
  console.log(error);
});