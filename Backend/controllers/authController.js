const User = require('../models/User');
const jwt = require('jsonwebtoken');


//Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1h',
    });
};

//Register user
exports.registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body;

    // Validate input
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "Please fill all fields" });
    }

    try {

        //check if user alreaqqdy exists

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"user already exits",
            });
        }

        // Create new user
        const user = await User.create({ fullName, email, password, profileImageUrl });
        const token = generateToken(user._id);
        res.status(201).json({ 
            id:user._id,
            user,
            token:generateToken(user._id),
         });
    } catch (error) {
        res.status(500).json({ message: "Error registering user" ,
            error:error.message
        });
    }
}

//Login user
exports.loginUser = async (req, res) => {
    const {email,password} = req.body;
    if(!email||!password){
        return res.status(400).json({
            message:"please fill all feilds"
        });
    }
    try{
        const user = await User.findOne({email});
        if(!user||!(await user.comparePassword(password))){
            return res.status(400).json({
                message:"Invalid Creditals"
            })
        }
        res.status(200).json({
            id:user._id,
            user,
            token:generateToken(user._id),
        });
    }
    catch(err){
        return res.status(500).json({
            message:"Error in login user",
            error:err.message
        });
    }
}

//Get user info
exports.getUserInfo = async (req, res) => {
    try{
        const user = await User.findById(req.user.id).select("-password");
        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }
        return res.status(200).json({
            user
        });
    }
    catch(err){
        return res.status(500).json({
            message:"Error in fetching details",
            error:err.message
        })
    }
}