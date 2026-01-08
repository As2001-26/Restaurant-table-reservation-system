import express from "express";
import cors from "cors";
import dotenv from 'dotenv';
import { dbconnection } from "./dbconnection.js";
import { errorMiddleware } from "./error.js";
import ReservationRouter from "./reservationRoute.js"


const app=express();
dotenv.config({path:"./config.env"});

app.use(cors({
    origin:[process.env.Frontend_URL],
    methods:["POST"],
    credentials:true,
})
);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/v1/reservation", ReservationRouter);
dbconnection();

app.use(errorMiddleware);

export default app;