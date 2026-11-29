import { Pool } from "pg";
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool
  .query("SELECT NOW()")
  .then((res) => {
    console.log("PostgreSQL Connected");
    console.log("Server Time:", res.rows[0].now);
  })
  .catch((err) => {
    console.error(" Database Connection Error:", err.message);
  });


export default pool;