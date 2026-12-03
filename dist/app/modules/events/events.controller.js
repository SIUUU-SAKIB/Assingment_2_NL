"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventController = void 0;
const catchAsync_1 = require("../../utilities/catchAsync");
const sendResponse_1 = require("../../utilities/sendResponse");
const http_status_codes_1 = require("http-status-codes");
const events_service_1 = require("./events.service");
const createEvent = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await events_service_1.EventService.createEvent(req.body, req.user?.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Event created successfully ✅",
        data: result
    });
});
const getEventById = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await events_service_1.EventService.getSingleEvent(req.params.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Event retrived successfully ✅",
        data: result
    });
});
const updateEvent = (0, catchAsync_1.catchAsync)(async (req, res) => {
    const result = await events_service_1.EventService.updateEvent(req.params.id, req.body, req.user?.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Event updated successfully ✅",
        data: result
    });
});
const deleteEvent = (0, catchAsync_1.catchAsync)(async (req, res) => {
    await events_service_1.EventService.deleteEvent(req.params.id, req.user?.id);
    (0, sendResponse_1.sendResponse)(res, {
        success: true,
        statusCode: http_status_codes_1.StatusCodes.OK,
        message: "Event deleted successfully ✅",
        data: null
    });
});
exports.EventController = {
    createEvent, getEventById, updateEvent, deleteEvent
};
