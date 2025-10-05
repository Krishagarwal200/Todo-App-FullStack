// Core Module
const path = require("path");

// External Module
const express = require("express");

const { default: mongoose } = require("mongoose");
const DB_PATH =
  "mongodb+srv://root:root@cluster0.waejye2.mongodb.net/todo?retryWrites=true&w=majority&appName=Cluster0";

const app = express();
app.use(express.urlencoded());
app.use(express.static(path.join(rootDir, "public")));
const errorsController = require("./controllers/errors");
app.use(errorsController.pageNotFound);

const PORT = 3000;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to Mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongo: ", err);
  });
