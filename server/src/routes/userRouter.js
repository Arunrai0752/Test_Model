import express from "express";
// import { Protect } from "../middlewares/authmiddleware.js"
import { loginUser,GetProfile, registerUser } from "../controllers/authController.js";



const router = express.Router();




router.post("/signUp", registerUser);
router.post("/login", loginUser);


export default router;
