import express from "express"
import { addToPlayList, loginUser, myProfile, registerUser } from "./controller.js";
import userAuth from "./middleware.js";

const router = express.Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.get("/user/profile", userAuth, myProfile);
router.post("/song/:id", userAuth, addToPlayList);


export default router;