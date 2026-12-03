"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const database_1 = require("./app/config/database");
const genEnv_1 = require("./app/config/genEnv");
const bookings_table_1 = require("./app/modules/bookings/bookings.table");
const events_table_1 = require("./app/modules/events/events.table");
const user_table_1 = require("./app/modules/user/user.table");
const startServer = async () => {
    try {
        await database_1.pool.query(`SELECT 1`);
        (0, user_table_1.userDB)();
        (0, events_table_1.createEvent)();
        (0, bookings_table_1.createBooking)();
        console.log(`DATABASE CONNETED SUCCESSFULLY`);
        app_1.default.listen(genEnv_1.envVars.PORT, () => {
            console.log(`SUCCESSFULLY RUNNING ON http://localhost:${genEnv_1.envVars.PORT}/api/v1`);
        });
    }
    catch (error) {
        console.log('Database connection failed');
        process.exit(1);
    }
};
startServer();
