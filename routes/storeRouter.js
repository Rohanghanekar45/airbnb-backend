// Core Modules
const path = require('path');

// External Module
const express = require('express');
const storeRouter = express.Router();

// Local Module
// const rootDir = require("../utils/pathUtil");
const storeController = require("../controllers/storeController");


storeRouter.get("/",
  storeController.getIndex
);

storeRouter.get("/bookings",
  storeController.getBookings
);



storeRouter.get("/homes",
  storeController.getHomes
);

storeRouter.get("/homes/:homeId", storeController.getHomeDetails);

storeRouter.post("/favourites",
  storeController.postAddToFavourite
);

storeRouter.get("/favourites",
  storeController.getFavouriteList
);

storeRouter.post("/delete-favourites/:homeId",
  storeController.postDeleteFavourites
);



module.exports = storeRouter;