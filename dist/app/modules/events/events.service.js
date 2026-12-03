"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const http_status_codes_1 = require("http-status-codes");
const database_1 = require("../../config/database");
const createError_1 = __importDefault(require("../../utilities/createError"));
const createEvent = async (payload, organizer_id) => {
    const result = await database_1.pool.query(`INSERT INTO events (
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *`, [
        payload.title,
        payload.description,
        payload.category,
        payload.date,
        payload.location,
        payload.total_seats,
        payload.price,
        organizer_id
    ]);
    return result.rows[0];
};
const getSingleEvent = async (event_id) => {
    const event = await database_1.pool.query(`
        SELECT * FROM events WHERE id=$1
        `, [event_id]);
    if (event.rowCount === 0) {
        throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Envent not found");
    }
    ;
    return event.rows[0];
};
const updateEvent = async (id, payload, organizer_id) => {
    const client = await database_1.pool.connect();
    console.log(id, payload, organizer_id);
    try {
        await client.query("BEGIN");
        const eventResult = await client.query(`SELECT id FROM events
       WHERE id = $1 AND organizer_id = $2
       FOR UPDATE`, [id, organizer_id]);
        if (eventResult.rows.length === 0) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Event not found");
        }
        let newAvailableSeats = null;
        if (payload.total_seats !== undefined) {
            const soldResult = await client.query(`SELECT COALESCE(SUM(tickets_booked), 0) AS sold
         FROM bookings
         WHERE event_id = $1 AND status = 'confirmed'`, [id]);
            const sold = Number(soldResult.rows[0].sold);
            const available = payload.total_seats - sold;
            if (available < 0) {
                throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, `Cannot reduce total seats below confirmed tickets sold (${sold})`);
            }
            newAvailableSeats = available;
        }
        const result = await client.query(`UPDATE events
       SET
         title = COALESCE($1, title),
         description = COALESCE($2, description),
         category = COALESCE($3, category),
         date = COALESCE($4, date),
         location = COALESCE($5, location),
         total_seats = COALESCE($6, total_seats),
         available_seats = COALESCE($7, available_seats),
         price = COALESCE($8, price),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $9 AND organizer_id = $10
       RETURNING *`, [
            payload.title ?? null,
            payload.description ?? null,
            payload.category ?? null,
            payload.date ?? null,
            payload.location ?? null,
            payload.total_seats ?? null,
            newAvailableSeats,
            payload.price ?? null,
            id,
            organizer_id,
        ]);
        await client.query("COMMIT");
        return result.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
};
const deleteEvent = async (id, organizer_id) => {
    const client = await database_1.pool.connect();
    try {
        await client.query("BEGIN");
        const eventResult = await client.query(`SELECT id, organizer_id FROM events WHERE id = $1 FOR UPDATE`, [id]);
        if (eventResult.rowCount === 0) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Event not found");
        }
        if (eventResult.rows[0].organizer_id !== organizer_id) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.FORBIDDEN, "You are not allowed to delete this event");
        }
        const confirmed = await client.query(`SELECT 1 FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`, [id]);
        if (confirmed.rowCount > 0) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "Cannot delete an event with confirmed bookings");
        }
        await client.query(`DELETE FROM bookings WHERE event_id = $1`, [id]);
        const deleted = await client.query(`DELETE FROM events WHERE id = $1 RETURNING id`, [id]);
        if (deleted.rowCount === 0) {
            throw new createError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "Event not found");
        }
        await client.query("COMMIT");
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error; // must rethrow
    }
    finally {
        client.release();
    }
};
exports.EventService = {
    createEvent, getSingleEvent, updateEvent, deleteEvent
};
