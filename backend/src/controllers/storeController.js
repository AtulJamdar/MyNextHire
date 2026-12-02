import pool from "../config/db.js";


export const createStore = async (req , res) => {
    try {
        const {name, email, address, owner_id} = req.body;
    if(!name || !email || !address || !owner_id){
        return res.status(400).json({message:"All fields are required"});
        

    }

    const newStore = await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, email, address, owner_id]
    );

    return res.status(201).json({store: newStore.rows[0]});
    } catch (error) {
        console.error("Create Store Error:", error);
    return res.status(500).json({message: "Internal Server Error"});
    }
}


export const getAllStores = async (req, res) => {
  try {
    const stores = await pool.query(
      `
      SELECT 
        s.*,
        COALESCE(AVG(r.rating), 0) AS avg_rating,
        COUNT(r.id) AS total_ratings,
        MAX(CASE WHEN r.user_id = $1 THEN r.rating END) AS user_rating
      FROM stores s
      LEFT JOIN ratings r
      ON s.id = r.store_id
      GROUP BY s.id
      ORDER BY s.id ASC
    `,
      [req.user.id]
    );

    return res.status(200).json({ stores: stores.rows });
  } catch (error) {
    console.error("Get Stores Error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};



