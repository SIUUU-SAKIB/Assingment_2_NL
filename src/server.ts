import app from "./app";
import { pool } from "./app/config/database";
import { envVars } from "./app/config/genEnv";
import { createBooking } from "./app/modules/bookings/bookings.table";
import { createEvent } from "./app/modules/events/events.table";
import { userDB } from "./app/modules/user/user.table";

const startServer = async () => {
    try {
        await pool.query(`SELECT 1`)
      userDB()
      createEvent()
      createBooking()
        console.log(`DATABASE CONNETED SUCCESSFULLY`)
        app.listen(envVars.PORT, () => {
            console.log(`SUCCESSFULLY RUNNING ON http://localhost:${envVars.PORT}/api/v1`)
        })
    } catch (error) {
        console.log('Database connection failed');
        process.exit(1)
    }
}
startServer()