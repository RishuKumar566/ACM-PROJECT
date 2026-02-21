const EventSchema = require("../models/EventModel");

// adding events

const add = async (req, res) => {
  const { name, description, link } = req.body;

  try {
    const events = new EventSchema({
      name: name,
      description:description,
      link:link,
    });
    const eventadded = await events.save();

    res.json({sucess: false, message:"Event was added"});
  } catch (err) {
    console.log("Error is :", err);
    res.json({sucess:false, message:"Event do not added"});
  }
};

// event removed

// event removed

const remove = async (req, res) => {
  const { id } = req.body;

  try {
    const deletedEvent = await EventSchema.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({ success: false, message: "Event not found" });
    }

    res.json({ success: true, message: "Event was removed" });
  } catch (err) {
    console.log("Error is:", err);
    res.status(500).json({ success: false, message: "Event was not removed" });
  }
};

// fetch all events 

const fetchEvents = async (req, res) =>{
    try{
        const allEvents = await EventSchema.find({});

        if(!allEvents){
            res.json({sucess:false, message:"Dont have any events"});
        }

        res.json({sucess:true, data: allEvents});
    }catch(err){
        console.log("Error is :", err);
        res.json({success:false, message:"error in fetching event"});
    }
}

module.exports = {add , remove, fetchEvents}
