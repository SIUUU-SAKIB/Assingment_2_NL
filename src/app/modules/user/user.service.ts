import { pool } from "../../config/database";

const getAllUsers = async() => {
const result =  await pool.query(`
    SELECT * FROM users
    `)
    
return {
  total:result.rowCount,
  data:result.rows
}
}
export const UserService = {
      getAllUsers
}