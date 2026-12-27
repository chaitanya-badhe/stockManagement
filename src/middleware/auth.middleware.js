const jwt = require("jsonwebtoken");

const User = require("../models/user");



const protect = async (req, res, next) => {
    try {
        //read  token 
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized "
            })
        }
        // verify token signature and expiry 


        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //Find user in DB 
        const user = await User.findById(decoded.userId);

        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: "invalid or expired token - user not authorised"
            });
        }

        // attached loggedinn user to the request 
        req.user = user;

        // pass controll  to the next controller 
        next();

    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Not  auhorized , invalid or expired token "
        });
    }
};

module.exports = { protect };