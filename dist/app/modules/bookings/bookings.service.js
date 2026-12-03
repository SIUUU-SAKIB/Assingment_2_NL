"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const http_status_codes_1 = require("http-status-codes");
const database_1 = require("../../config/database");
const createError_1 = __importDefault(require("../../utilities/createError"));
const createBooking = async (attendee_id, payload) => {
    const { event_id, tickets_booked } = payload;
    const client = await database_1.pool.connect();
    try {
        await client.query("BEGIN");
        const eventResult = await client.query(`SELECT id, organizer_id, date, available_seats,
              price * $2 AS total_price
       FROM events
       WHERE id = $1
       FOR UPDATE`, [event_id, tickets_booked]);
        const event = eventResult.rows[0];
        if (!event) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Event not found");
        }
        if (+event.organizer_id === +attendee_id) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.FORBIDDEN, "Organizers cannot book their own events");
        }
        if (new Date(event.date) < new Date()) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Event has already passed");
        }
        if (event.available_seats < tickets_booked) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, event.available_seats === 0
                ? "Event is sold out"
                : `Only ${event.available_seats} seat(s) available`);
        }
        await client.query(`UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`, [tickets_booked, event_id]);
        const bookingResult = await client.query(`INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
       VALUES ($1, $2, $3, $4, 'confirmed')
       RETURNING *`, [event_id, attendee_id, tickets_booked, event.total_price]);
        await client.query("COMMIT");
        return bookingResult.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
};
const getUserBookings = async (user_id) => {
    const result = await database_1.pool.query(`SELECT b.id, b.tickets_booked, b.total_price, b.status, b.created_at,
            e.id AS event_id, e.title, e.date, e.location
     FROM bookings b
     JOIN events e ON e.id = b.event_id
     WHERE b.attendee_id = $1
     ORDER BY b.created_at DESC, b.id DESC`, [user_id]);
    return result.rows.map((row) => ({
        id: row.id,
        event: {
            id: row.event_id,
            title: row.title,
            date: row.date,
            location: row.location,
        },
        tickets_booked: row.tickets_booked,
        total_price: row.total_price,
        status: row.status,
        created_at: row.created_at,
    }));
};
const cancelBooking = async (booking_id, user_id) => {
    const client = await database_1.pool.connect();
    await client.query("BEGIN");
    const peek = await client.query(`SELECT event_id FROM bookings WHERE id = $1`, [booking_id]);
    if (peek.rowCount === 0) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Booking not found");
    }
    const eventResult = await client.query(`SELECT id, date FROM events WHERE id = $1 FOR UPDATE`, [peek.rows[0].event_id]);
    const event = eventResult.rows[0];
    const bookingResult = await client.query(`SELECT * FROM bookings WHERE id = $1 FOR UPDATE`, [booking_id]);
    const booking = bookingResult.rows[0];
    if (!booking) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Booking not found");
    }
    if (booking.attendee_id !== user_id) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.FORBIDDEN, "You are not allowed to cancel this booking");
    }
    if (booking.status === "cancelled") {
        throw new createError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "Booking is already cancelled");
    }
    if (new Date(event.date) < new Date()) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Cannot cancel a booking after the event has started");
    }
    const updated = await client.query(`UPDATE bookings
       SET status = 'cancelled', updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`, [booking_id]);
    await client.query(`UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`, [booking.tickets_booked, booking.event_id]);
    await client.query("COMMIT");
    return updated.rows[0];
};
exports.BookingService = {
    createBooking, getUserBookings, cancelBooking
};
