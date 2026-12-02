import pool from "../config/db.js";

export const getDashboard = async (req, res) => {
  try {
    const usersResult = await pool.query("SELECT COUNT(*) FROM users");
    const storesResult = await pool.query("SELECT COUNT(*) FROM stores");
    const ratingsResult = await pool.query("SELECT COUNT(*) FROM ratings");

    return res.status(200).json({
      totalUsers: Number(usersResult.rows[0].count),
      totalStores: Number(storesResult.rows[0].count),
      totalRatings: Number(ratingsResult.rows[0].count),
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, address, role FROM users ORDER BY id ASC"
    );

    return res.status(200).json({ users: result.rows });
  } catch (error) {
    console.error("Get Users Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
