import { pool } from "../../config/database";
import { ICreateEvent} from "./events.interface";

const createEvent = async (
  payload: ICreateEvent,
  organizer_id: string
) => {
  const result = await pool.query(
    `INSERT INTO events (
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
    RETURNING *`,
    [
      payload.title,
      payload.description,
      payload.category,
      payload.date,
      payload.location,
      payload.total_seats,
      payload.price,
      organizer_id
    ]
  );

  return result.rows[0];
};

export const EventService = {
    createEvent
}