import jwt, {} from "jsonwebtoken";
import User, {} from "./model.js";
const userAuth = async (req, res, next) => {
    const token = req.headers.token;
    if (!token) {
        res.status(403).json({ message: "Unauthrozation Token" });
        return;
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded._id) {
            res.status(403).json({ message: "Unauthrize/Expire Token" });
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
    }
    catch (error) {
        res.status(403).json({ message: "Middleware Error" });
    }
};
export default userAuth;
