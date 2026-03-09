const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async(req,res)=>{

    const {name,email,password} = req.body;

    try{

        let user = await User.findOne({email});

        if(user){
            return res.status(400).json({msg:"User already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        user = new User({
            name,
            email,
            password:hashedPassword
        });

        await user.save();

        const payload = {
            user:{
                id:user.id
            }
        };

        jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"},(err,token)=>{

            res.json({token});

        });

    }catch(err){

        res.status(500).send("Server Error");

    }

};

exports.login = async(req,res)=>{

    const {email,password} = req.body;

    try{

        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({msg:"Invalid credentials"});
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(400).json({msg:"Invalid credentials"});
        }

        const payload = {
            user:{
                id:user.id
            }
        };

        jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"},(err,token)=>{

            res.json({token});

        });

    }catch(err){

        res.status(500).send("Server Error");

    }

};