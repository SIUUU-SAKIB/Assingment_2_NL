"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingController = void 0;
const catchAsync_1 = require("../../utilities/catchAsync");
const sendResponse_1 = require("../../utilities/sendResponse");
const bookings_service_1 = require("./bookings.service");
const createBookings = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await bookings_service_1.BookingService.createBooking(req.user?.id, req.body);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: 200,
        message: "Ticket booked successfully",
        data: result
    });
});
const getUserBookings = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const data = await bookings_service_1.BookingService.getUserBookings(req.user?.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: 200,
        message: "Bookings retrieved successfully",
        data: data,
    });
});
const cancelBooking = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const data = await bookings_service_1.BookingService.cancelBooking(req.params.id, req.user?.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: 200,
        message: "Bookings cancelled successfully",
        data: data,
    });
});
exports.BookingController = {
    createBookings, getUserBookings, cancelBooking
};
