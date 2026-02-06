import type { AuthenticatedRequest } from "./middleware.js";
import User from "./model.js";
import TryCatch from "./TryCatch.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const registerUser = TryCatch(async (req, res) => {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });

    if (user) {
        return res.status(400).json({ message: "Email Already Exists" })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    user = await User.create({
        name, email, password: hashPassword
    })

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET as string, {
        expiresIn: '7d'
    });

    res.status(201).json({
        message: "User Register ",
        user,
        token
    })
})

export const loginUser = TryCatch(async (req, res) => {

    const { email, password } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "Invalid Email" });
    }

    const comparePassword = await bcrypt.compare(password, user.password);

    if (!comparePassword) {
        return res.status(400).json({ message: "Incorrect Password" });
    }

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET as string, {
        expiresIn: "7d"
    })

    res.status(200).json({
        message: "User Login",
        user,
        token
    })
})

export const myProfile = TryCatch(async (req: AuthenticatedRequest, res) => {
    const user = req.user;
    res.status(200).json(user);
})

export const addToPlayList = TryCatch(async (req: AuthenticatedRequest, res) => {
    const userId = req.user?._id;
    const songId = req.params.id as string ;

    const user = await User.findById(userId);
    if (!user) {
        res.status(404).json({ message: "User Not Found" });
        return;
    }

    if (user?.playlist.includes(songId)) {
        const index = user.playlist.indexOf(songId)

        user.playlist.splice(index, 1);

        await user.save();
        res.json({
            message: "Remove From PlayList"
        });
        return;
    }

    user.playlist.push(songId);

    await user.save();
    res.json({
        message: "Added To Playlist"
    })
})