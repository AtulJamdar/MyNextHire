import pool from "../config/db.js";

export const submitRating = async (req, res) => {
  try {
    const store_id = req.params.id;
    const { rating } = req.body;
    const user_id = req.user.id;
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({message: "Rating must be between 1 and 5"});
    }
    const result = await pool.query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, store_id)
       DO UPDATE SET rating = EXCLUDED.rating
       RETURNING *`,
      [user_id, store_id, rating]
    );
    
    return res.status(200).json({message: "Rating submitted successfully",rating: result.rows[0]});
  } catch (error) {
    return res.status(500).json({message: "Internal Server Error"});
  }
}