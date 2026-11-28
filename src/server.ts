import app from "./app";
import { pool } from "./app/config/database";
import { envVars } from "./app/config/genEnv";

const startServer = async () => {
    try {
        await pool.query(`SELECT 1`)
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