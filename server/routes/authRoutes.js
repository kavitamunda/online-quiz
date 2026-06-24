const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async(req,res)=>{

    const {name,email,password}=req.body;

    const hashPassword =
        await bcrypt.hash(password,10);

    const user = new User({
        name,
        email,
        password:hashPassword
    });

    await user.save();

    res.json("User Registered");
});

router.post("/login", async(req,res)=>{

    const {email,password}=req.body;

    const user =
        await User.findOne({email});

    if(!user){
        return res.json("User Not Found");
    }

    const valid =
        await bcrypt.compare(
            password,
            user.password
        );

    if(!valid){
        return res.json("Wrong Password");
    }

    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET
    );

    res.json(token);
});

module.exports = router;