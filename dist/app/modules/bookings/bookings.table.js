"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBooking = void 0;
const database_1 = require("../../config/database");
const createBooking = async () => {
    await database_1.pool.query(`   
CREATE TABLE IF NOT EXISTS bookings (
    id BIGSERIAL PRIMARY KEY,
    event_id BIGINT NOT NULL
        REFERENCES events(id) ON DELETE CASCADE,
    attendee_id UUID NOT NULL
        REFERENCES users(id) ON DELETE RESTRICT,
    tickets_booked INTEGER NOT NULL
        CHECK (tickets_booked > 0),
    total_price NUMERIC(10, 2) NOT NULL
        CHECK (total_price >= 0),
    status VARCHAR(20) NOT NULL DEFAULT 'confirmed'
        CHECK (status IN ('confirmed', 'cancelled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`);
};
exports.createBooking = createBooking;
