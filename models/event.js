import mongoose from "mongoose";

const eventSchema = mongoose.Schema({
  eventId: {
    type: String,
    required: true,
    unique: true,
  },
  eventName: {
    type: String,
    requred: true,
  },
  totalSeats: {
    type: Number,
    required: true
  },
  availableSeats: {
    type: Number,
    required: true
  },
  version: {
    type: Number,
    required: true,
    default: 0,
  },
});

const Event =  mongoose.model("Event", eventSchema);

export default Event;