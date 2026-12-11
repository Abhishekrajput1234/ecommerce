
const Admin = require("../model/admin");
const bcrypt = require('bcrypt');

const AdminController = async (req, res) => {

    try {

        // Get data from request body
        const { username, password } = req.body;

        // Check empty fields
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        // Check if username already exists
        const existingAdmin = await Admin.findOne({
            username: username.trim()
        });

        if (existingAdmin) {
            return res.status(409).json({
                success: false,
                message: "Admin already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new admin
        const admin = await Admin.create({
            username: username.trim(),
            password: hashedPassword
        });

        // Send success response
        return res.status(201).json({
            success: true,
            message: "Admin created successfully",
            admin: {
                id: admin._id,
                username: admin.username
            }
        });

    }

    catch (err) {

        // Handle duplicate username error
        if (err.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Username already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: err.message
        });

    }

};

module.exports = AdminController;
