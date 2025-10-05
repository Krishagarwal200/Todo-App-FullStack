// Core Module
const path = require("path");

// External Modules
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Custom Modules
const todoItemsRouter = require("./routes/todoItemsRouter");
const errorsController = require("./controllers/errors");

// Constants
const DB_PATH =
  "mongodb+srv://krish5932n_db_user:7DpZokr3rfNmBlfP@todo.4xodh5i.mongodb.net/";

const PORT = 3000;

// Initialize Express App
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/todo", todoItemsRouter);

// 404 Error Handler
app.use(errorsController.pageNotFound);

// Database Connection & Server Startup
mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ Error while connecting to MongoDB: ", err);
  });

module.exports = app;
