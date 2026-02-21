const express = require("express");
const {add , remove, fetchEvents} = require("../controllers/EventController");

const eventRouter = express.Router();

eventRouter.post("/add", add);
eventRouter.post("/remove", remove);
eventRouter.get("/eventlist",fetchEvents);

module.exports = eventRouter;