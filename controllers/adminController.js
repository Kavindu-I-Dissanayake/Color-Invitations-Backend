import Admin from "../models/Admin.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


// Create Admin
export const createAdmin = async (req, res) => {

    try {

        const { username, password } = req.body;


        const existingAdmin = await Admin.findOne({ username });

        if (existingAdmin) {
            return res.status(400).json({
                message: "Admin already exists"
            });
        }


        const hashedPassword = await bcrypt.hash(password, 10);


        const admin = await Admin.create({
            username,
            password: hashedPassword
        });


        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                id: admin._id,
                username: admin.username
            }
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// Admin Login
export const loginAdmin = async (req, res) => {

    try {

        const { username, password } = req.body;


        const admin = await Admin.findOne({ username });


        if (!admin) {

            return res.status(401).json({
                message: "Invalid username or password"
            });

        }


        const isPasswordCorrect = await bcrypt.compare(
            password,
            admin.password
        );


        if (!isPasswordCorrect) {

            return res.status(401).json({
                message: "Invalid username or password"
            });

        }


        const token = jwt.sign(
            {
                id: admin._id,
                username: admin.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );


        res.json({

            message: "Login successful",

            token

        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};