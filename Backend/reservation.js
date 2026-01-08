
import ErrorHandler from "./error.js";
import { Reservation } from "./reservationSchema.js";

export const sendReservation = async (req, res, next) => {

    const { firstName, lastName, email, phone, date, time } = req.body;

    // Check if req.body exists
    if (!req.body) {
        return next(new ErrorHandler("Request body is missing", 400));
    }

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !date || !time) {
        return next(new ErrorHandler("Please fill full reservation form", 400));
    }

    try {
        // Correct way to insert
        await Reservation.create({
            firstName,
            lastName,
            email,
            phone,
            date,
            time
        });

        res.status(200).json({
            success: true,
            message: "Reservation Sent Successfully",
        });

    } catch (error) {

        // Handle mongoose validation errors
        if (error.name === "ValidationError") {
            const validationErrors = Object.values(error.errors).map(
                (err) => err.message
            );
            return next(new ErrorHandler(validationErrors.join(" , "), 400));
        }

        next(error);
    }
};
