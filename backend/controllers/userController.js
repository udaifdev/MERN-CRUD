import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';


// Login User
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        const token = generateToken(res, user._id);
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            image: user.image,
            token
        })
    } else {
        res.status(401);
        throw new Error('Invalid email or password')
    }

});


// Register User
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    console.log('register -------->', name, email, password);

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        return res.status(409).json({ error: "User already exists" });
    }

    const image = req.file ? req.file.filename : ""; // Check if an image was uploaded

    const user = await User.create({
        name,
        email,
        password,
        image, // Store the image filename
    });

    if (user) {
        const token = generateToken(res, user._id); // Token generation
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            image: user.image, // Include image in response
            token,
        });
    } else {
        res.status(400).json({ error: "Invalid User Data" });
    }
});



// Logout User
const logoutUser = asyncHandler(async (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0)
    })
    res.status(200).json({ message: 'Logout User succsus' });
});



// Get User Profile
const getUserProfile = asyncHandler(async (req, res) => {
    try {
        const user = {
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
        res.status(200).json({ message: 'Get User Profile' });
    } catch (error) {
        console.log('error undallo getuser profile ---->');
    }
});


// Update User Profile
const updateUserProfile = asyncHandler(async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const token = generateToken(res, user._id)
        if (user) {
            user.name = req.body.name || user.name
            user.email = req.body.email || user.email

            if (req.body.password) {
                user.password = req.body.password;
            }
            if(req.file && req.file.filename) {
                user.image = req.file.filename
            }
            const updateUser = await user.save()
            res.status(200).json({
                _id: updateUser._id,
                name: updateUser.name,
                email: updateUser.email,
                image: updateUser.image,
                token
            });
        } else {
            res.status(404);
            throw new Error('User Not Found');
        }

    } catch (error) {
        console.log('update user profile error undallo ---->  ', error);
    }
});

export { authUser, registerUser, logoutUser, getUserProfile, updateUserProfile };
