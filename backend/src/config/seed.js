import bcrypt from "bcryptjs";
import pool from "./db.js";

const seed = async () => {
  try {
    const adminPassword = await bcrypt.hash("Admin@1234", 10);

    await pool.query(
      `INSERT INTO users (name, email, password_hash, address, role)
       VALUES ($1, $2, $3, $4, 'admin')
       ON CONFLICT (email) DO NOTHING`,
      ["System Administrator User", "admin@gmail.com", adminPassword, "HQ Admin Office"]
    );

    const ownerResult = await pool.query(
      `SELECT id FROM users WHERE role = 'store_owner' LIMIT 1`
    );
    const ownerId = ownerResult.rows[0]?.id || 1;

    await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES
         ('Fresh Mart Superstore', 'freshmart@gmail.com', 'MG Road, Bengaluru', $1),
         ('Tech Hub Electronics', 'techhub@gmail.com', 'Connaught Place, Delhi', $1)
       ON CONFLICT (email) DO NOTHING`,
      [ownerId]
    );

    console.log("Seed completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);
    process.exit(1);
  }
};

seed();
