import express from "express";
import "dotenv/config";
import authMiddleware from "../middleware/authMiddleware.js";
import pool from "../config/database.js";
const router = express.Router();
import bcrypt from "bcryptjs";

/**
 * Endpoint to get user info from database to be displayed on user page
 */
router.get("/get-user-info", authMiddleware, async (req, res) => {
    const user = req.user.username;
    console.log("Fetching info for user: ", user);

    try{

        // query for getting email, username, and time account created matching on username from request
        const [rows] = await pool.execute(
            "SELECT email, username, created_at, favoritePlantId FROM users WHERE username = ?",
            [user]
        );

        if(!rows.length > 0){
            return res.status(404).json({message: "User not found"});
        }
        const userInfo = rows[0];
        return res.json({
            user: userInfo
        });
    }catch(err){
        console.log(err);
    }
});


router.get("/get-favorite-plant-id", authMiddleware, async (req, res) => {
    const user = req.user.username;

    try{
        const [rows] = await pool.execute(
            "SELECT favoritePlantId FROM users WHERE username = ?",
            [user]
        );

        if(!rows.length > 0){
            return res.status(404).json({message: "User not found"});
        }

        const userInfo = rows[0];
        return res.json({
            id: userInfo
        });
    }catch(err){
        console.log(err);
        res.status(500).json({message: "Error deleting user"});
    }
})

router.post("/set-favorite-plant-id", authMiddleware, async (req, res) => {
    const username = req.user.username;
    const plantId = req.body.plantId;
    console.log(`Updating user: ${username} For favorite plant ID: ${plantId}`);
    try {
        const [result] = await pool.execute(
            "UPDATE users SET favoritePlantId = ? WHERE username = ?",
            [plantId, username]
        );

        if(result.affectedRows === 0) res.status(404).json({message: "User not found"});

        return res.status(200).json({
            message: "User updated successfully",
        });

    }catch(err){
        res.status(500).json({message: "Error updating favorite plant ID"});
    }
});


router.post("/email-change", authMiddleware, async (req, res) => {
    const username = req.user.username;
    const email = req.body.email;
    console.log(`Updating user: ${username} For email: ${email}`);
    try {
        const [result] = await pool.execute(
            "UPDATE users SET email = ? WHERE username = ?",
            [email, username]
        );

        if(result.affectedRows === 0) res.status(404).json({message: "User not found"});

        return res.status(200).json({
            message: "User updated successfully",
        });

    }catch(err){
        res.status(500).json({message: "Error updating email"});
    }
});


router.post("/delete-user", authMiddleware, async (req, res) => {
    const username = req.user.username;
    console.log("Deleting user", username);

    try{
        const [result] = await pool.execute(
            "DELETE FROM users WHERE username = ?",
            [username]
        );

        if(result.affectedRows === 0){
            return res.status(404).json({message: "User not found"});
        }

        // clear their cookie so they can't access authenticated endpoints
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
        });

        return res.status(200).json({
            message: "User deleted successfully",
        });
    }catch(err){
        res.status(500).json({message: "Error deleting user"});
    }
});


router.post("/password-change", authMiddleware, async (req, res) => {
    const username = req.user.username;
    const currPassword = req.body.currentPassword;
    const newPwd = req.body.newPassword;

    try {
        const [rows] = await pool.execute(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );
        const user = rows[0];

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const storedHash = user.password_hash;

        const match = await bcrypt.compare(currPassword, storedHash);
        if (!match) {
            return res.status(400).json({ message: "Current password is incorrect" });
        }


        const hashedPassword = await bcrypt.hash(newPwd, 10);

        const [result] = await pool.execute(
            "UPDATE users SET password_hash = ? WHERE username = ?",
            [hashedPassword, username]
        );

        if(result.affectedRows === 0){
            return res.status(404).json({
                message: "Error updating user"
            });
        }
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            path: "/",
            });
        res.status(200).json({ message: "Password changed successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});


export default router;