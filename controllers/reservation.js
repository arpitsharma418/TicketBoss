import Reservation from "../models/reservation.js";
import Event from "../models/event.js";

const reserveSeat = async (req, res) => {
  const { partnerId, seats } = req.body;

  if (!partnerId) {
    return res.status(400).json({ message: "Partner ID is required!" });
  }

  if (seats <= 0 || seats > 10) {
    return res
      .status(400)
      .json({ message: "Please Request from 1 to 10 seat" });
  }

  try {
    const event = await Event.findOne({ eventId: "node-meetup-2025" });

    if (event.availableSeats < seats) {
      res.status(409).json({ message: "Not enough seats left" });
    }

    const updatedEvent = await Event.findOneAndUpdate(
      {
        eventId: "node-meetup-2025",
        version: event.version,
      },
      {
        $inc: {
          availableSeats: -seats,
          version: 1,
        },
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res
        .status(409)
        .json({ message: "Not enough seats left. Please try again" });
    }

    const newReservation = new Reservation({ partnerId, seats });
    await newReservation.save();

    return res.status(201).json({
      reservationId: newReservation._id,
      allocatedSeats: seats,
      status: "Confirmed",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

const getDetailAboutEvent = async (req, res) => {
  const eventInfo = await Event.find().select("-_id -__v");

  return res.status(200).json(eventInfo);
};

const cancelSeat = async (req, res) => {
  const { reservationId } = req.params;

  try {
    if (!reservationId) {
      return res.status(409).json({ message: "No such seat exists" });
    }

    const isExist = await Reservation.findOne({ _id: reservationId });

    if (!isExist) {
      return res.status(404).json({ message: "Not found" });
    }

    const cancelledSeats = await Reservation.findOneAndDelete({
      _id: reservationId,
    });

    await Event.findOneAndUpdate(
      {
        eventId: "node-meetup-2025",
      },
      {
        $inc: {
          availableSeats: +cancelledSeats.seats,
        },
      },
      { new: true }
    );

    return res.status(204).json({message: "Seat is cancelled"});
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

export { reserveSeat, getDetailAboutEvent, cancelSeat };
