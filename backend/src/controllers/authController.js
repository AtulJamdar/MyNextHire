// import pool, bcrypt, jwt
import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    
    const {name,email, password} = req.body
    
    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"});
    }

    if(name.length < 20 || name.length > 60){
        return res.status(400).json({message:"Name must be between 20 and 60 characters"});
    }

    const passwordRegex =/^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,16}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be 8-16 characters with at least 1 uppercase letter and 1 special character",
      });
    }
    
     const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, role`,
      [name, email, hashedPassword]
    );

    const user = result.rows[0];

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );


    return res.status(201).json({
      message: "User registered successfully",
      user,
      token,
    });
  } catch (error) {
    
    console.error("Signup Error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  
  }
}