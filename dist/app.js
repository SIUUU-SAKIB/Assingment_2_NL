"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const sendResponse_1 = require("./app/utilities/sendResponse");
const http_status_codes_1 = require("http-status-codes");
const user_routes_1 = require("./app/modules/user/user.routes");
const globalErrorHandler_1 = __importDefault(require("./app/utilities/globalErrorHandler"));
const auth_routes_1 = require("./app/modules/auth/auth.routes");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const events_routes_1 = require("./app/modules/events/events.routes");
const bookings_routes_1 = require("./app/modules/bookings/bookings.routes");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use(`/api/v1/user`, user_routes_1.userRoutes);
app.use(`/api/v1/auth`, auth_routes_1.authRoutes);
app.use(`/api/v1/events`, events_routes_1.eventRoutes);
app.use(`/api/v1/bookings`, bookings_routes_1.BookingRoutes);
app.get(`/api/v1`, (req, res) => {
    (0, sendResponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.StatusCodes.OK,
        success: true,
        message: "Event hive backend running smoothly 😍✅😍✅"
    });
});
app.use(globalErrorHandler_1.default);
exports.default = app;
