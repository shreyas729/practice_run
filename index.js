import express from "express"
import pool from "./config/db.js"
const app = express()




try {
  const result = await pool.query("SELECT NOW()");
  console.log("DB connected at", result.rows[0].now);
} catch (err) {
  console.error("DB connection failed:", err.message);
  process.exit(1);
}


app.listen(process.env.PORT, ()=>{
    console.log(`Listening on ${process.env.PORT}`)
})
