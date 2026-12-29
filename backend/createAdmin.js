require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
    try {
        const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } =
            process.env;

        if (!MONGO_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Missing admin environment configuration.");
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error("Admin password must contain at least 12 characters.");
        }

        await mongoose.connect(MONGO_URI);

        const email = ADMIN_EMAIL.trim().toLowerCase();

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin && existingAdmin.role !== "admin") {
            throw new Error(
                "This email already belongs to a student. Use a separate admin email."
            );
        }

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

        const admin = await User.findOneAndUpdate(
            { email },
            {
                $set: {
                    name: ADMIN_NAME,
                    email,
                    password: hashedPassword,
                    role: "admin",
                    college: "Student Expense Tracker Administration",
                },
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        console.log("Admin account created successfully!");
        console.log("Admin Email:", admin.email);
        console.log("Admin Role:", admin.role);

    } catch (error) {
        console.error("Admin Setup Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};
createAdmin();