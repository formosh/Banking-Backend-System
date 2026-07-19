const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const tokenBlackListModel = require("../models/blackList.model");

async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.token || req.headers.authorization?.split(" ")[ 1 ];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized, no token provided" });
        }

        const isBlacklisted = await tokenBlackListModel.findOne({ token });

        if (isBlacklisted) {
            return res.status(401).json({ message: "Unauthorized, token is blacklisted" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({ message: "Unauthorized, user not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized, invalid token" });
    }
}

async function authSystemUserMiddleware(req, res, next) {
    try {
        const token = req.cookies?.token || req.headers.authorization?.split(" ")[ 1 ];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized, no token provided" });
        }

        const isBlacklisted = await tokenBlackListModel.findOne({ token });

        if (isBlacklisted) {
            return res.status(401).json({ message: "Unauthorized, token is blacklisted" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId).select("+systemUser");

        if (!user || !user.systemUser) {
            return res.status(403).json({ message: "Forbidden, system user access required" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized, invalid token" });
    }
}

module.exports = {
    authMiddleware,
    authSystemUserMiddleware
};
