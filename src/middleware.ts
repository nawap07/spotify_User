import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import User, { type IUser } from "./model.js";

export interface AuthenticatedRequest extends Request {
    user?: IUser | null
}

const userAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    const token = req.headers.token as string;

    if (!token) {
        res.status(403).json({ message: "Unauthrozation Token" })
        return;
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

        if (!decoded || !decoded._id) {
            res.status(403).json({ message: "Unauthrize/Expire Token" })
            return;
        }
        const userId = decoded._id;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            res.status(403).json({ message: "User is not Found" });
            return;
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(403).json({ message: "Middleware Error" })
    }
}

export default userAuth;