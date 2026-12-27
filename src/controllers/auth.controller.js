const authService = require('../services/auth.service');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;


        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "name , email ,password are required",

            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "password must be at least 6 characters long "
            });
        }

        const user = await authService.registerUser({ name, email, password });

        return res.status(201).json({
            success: true,
            message: "User registered sucessfully",
            data: user,
        });



    } catch (error) {
        const statusCode = error.statusCode || 500;
        return res.status(statusCode).json({
            success: false,
            message: error.message || "something went wrong"
        });
    }



};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password is required",

            })
        }


        const { token, user } = await authService.loginUser({ email, password });

        //set  cookies


        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login sucessfull",
            data: user,
        });

    }
    catch (error) {
        const statusCode = error.statusCode || 500;
        return res.status(statusCode).json({
            success: false,
            message: error.message || "something went wrong"

        });

    }

};

//getMe 

const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: req.user,
    });
};



//update user  profile

const updateProfile = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json(
                {
                    success: false,
                    message: "name is required"
                }

            );
        }

        const updatedUser = await authService.updateProfile(req.user._id, {
            name: name.trim(),
        });


        return res.status(200).json({
            success: true,
            message: "profile updated sucessfully",
            data: updatedUser,
        });

    } catch (error) {
        const statusCode = error.statusCode || 500;
        return res.status(statusCode).json({
            success: false,
            message: error.message || "somethig went wrong",
        });
    }
};



module.exports = { register, login, getMe, updateProfile };