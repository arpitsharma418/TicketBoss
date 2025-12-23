import express from "express";
import mongoose from "mongoose";
import Event from "./models/event.js";
import "dotenv/config";
import ReservationRoute from "./routes/reservation.js";

const app = express();

// Connecting with mongodb database with mongoose
const mongoDB_url = process.env.MONGODB_URL;
main()
  .then(() => {
    console.log("Server successfully connected to DB");
  })
  .catch((err) => {
    console.log("Error in Connecting with Database", err);
  });

async function main() {
  await mongoose.connect(mongoDB_url);
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", ReservationRoute);

createEvent();

async function createEvent() {
  const isEventExist = await Event.find();

  try {
    if (isEventExist.length === 0) {
      await Event.create({
        eventId: "node-meetup-2025",
        eventName: "Node.js Meet-up",
        totalSeats: 500,
        availableSeats: 500,
        version: 0,
      });
    }
  } catch (error) {
    console.log(error);
  }
}

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
