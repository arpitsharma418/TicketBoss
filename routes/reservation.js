import express from "express";
import { reserveSeat, getDetailAboutEvent, cancelSeat } from "../controllers/reservation.js";

const router = express.Router();

router.post("/reservation", reserveSeat);
router.get("/reservation", getDetailAboutEvent);
router.get("/reservation/:reservationId", cancelSeat);

export default router;
