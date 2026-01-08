import express from "express";
import { sendReservation } from "./reservation.js";
const router=express.Router();
router.post('/send', sendReservation);

export default router;