import pool from "../config/db.js";

export const getOwnerDashboard = async (req, res) => {
  try {
    const avgResult = await pool.query(
      `SELECT COALESCE(AVG(r.rating), 0) AS avg_rating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.owner_id = $1`,
      [req.user.id]
    );

    const ratingsResult = await pool.query(
      `SELECT
        r.id,
        u.name,
        u.email,
        s.name AS store_name,
        r.rating
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       JOIN stores s ON r.store_id = s.id
       WHERE s.owner_id = $1
       ORDER BY r.id DESC`,
      [req.user.id]
    );

    return res.status(200).json({
      avgRating: Number(avgResult.rows[0].avg_rating),
      ratings: ratingsResult.rows,
    });
  } catch (error) {
    console.error("Owner Dashboard Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
