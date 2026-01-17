
// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const hostcontroller = require("../controllers/hostController");

hostRouter.get("/add-home", hostcontroller.getAddHome);
hostRouter.post("/add-home", hostcontroller.postAddHome);
hostRouter.get("/host-home-list", hostcontroller.getHostHomes);
hostRouter.get("/edit-home/:homeId", hostcontroller.getEditHome);
hostRouter.post("/edit-home", hostcontroller.postEditHome);
hostRouter.post("/delete-home/:homeId", hostcontroller.postDeleteHome);
  

//for multiple exports use =>
// exports.hostRouter = hostRouter;

//for single export use =>
module.exports = hostRouter;