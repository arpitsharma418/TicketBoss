import mongoose from "mongoose";

const reservationSchema = mongoose.Schema({
    partnerId: {
        type: String,
        required: true,
    },
    seats: {
        type: Number,
        required: true,
    }
});

const Reservation = mongoose.model("Reservation", reservationSchema);

export default Reservation;