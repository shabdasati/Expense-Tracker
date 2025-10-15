const express = require('express');
const {protect} = require("../middlewares/authMiddleware");
const router = express.Router();
const User = require('../models/User');


const { registerUser, loginUser, getUserInfo } = require('../controllers/authController');
const upload = require('../middlewares/uploadMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/getUser',protect, getUserInfo);

// router.post('/upload-image',upload.single("image"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({
//             message:"No file uploaded"
//         });
//     }
//     const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

//     return res.status(200).json({
//         imageUrl
//     });
// });
router.post('/upload-image', protect, upload.single("image"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    // ✅ NEW: Update image URL in user profile
    try {
        const userId = req.user.id; // This works only if `protect` middleware is used
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.profileImageUrl = imageUrl;
        await user.save();

        return res.status(200).json({
            message: "Image uploaded successfully",
            imageUrl,
        });
    } catch (err) {
        return res.status(500).json({ message: "Failed to save image URL", error: err.message });
    }
});

module.exports = router;

