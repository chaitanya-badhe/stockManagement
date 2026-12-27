const bcrypt = require("bcryptjs");

const User = require("../models/user");
const generateToken = require("../utils/generateToken");

const registerUser = async ({ name, email, password }) => {
    //1.checking if  email  is already  registered  and normalizinng it to the lowercase
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
        const error = new Error("email is already registered");
        error.statusCode = 409
        throw error
    }

    //2.Hash password 
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    //3.save new  user to MONGODB :

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })


    // returning only  safe  fields 

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        createdAt: user.createdAt
    };


}



const loginUser = async ({ email, password }) => {
    //find user  including password 
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    //2. check  deactivated accounts 
    if (!user.isActive) {
        const error = new Error("user account is deactivated");
        error.statusCode = 401;
        throw error;
    }

    // 3.comparing user entered password with hashed password 
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error
    }

    // create a token 

    const token = generateToken(user._id);

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            isActive: user.isActive,
        },
    };

};


const updateProfile = async (userId, { name }) => {
    const updateUser = await User.findByIdAndUpdate(
        userId,
        { name },
        { new: true, runValidators: true }
    );

    if (!updateUser) {
        const error = new Error("user not found");
        error.statusCode = 404;
        throw error
    }

    return {
        id: updateUser._id,
        name: updateUser.name,
        email: updateUser.email,
        isActive: updateUser.isActive,
    };
};


module.exports = { registerUser, loginUser, updateProfile };