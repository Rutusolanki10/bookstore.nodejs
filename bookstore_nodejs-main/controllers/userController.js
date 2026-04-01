import User from "../models/User.js";

export const getSignUp = (req,res)=>{
    res.render('signup');
}

export const registerUser = async(req,res)=>{
    try{
        const {username,password} = req.body;
        await User.create({username,password});
        res.redirect('/login');
    }
    catch(error){
        console.log("Failed to register user.!!", error);
        res.status(500).send('Error registering user');
    }
}

export const getLogin = (req,res)=>{
    res.render('signin');
}

export const loginUser = async(req,res)=>{
    try{
        const {username,password} = req.body;
        const user = await User.findOne({username,password});
        if(!user){
            return res.status(401).send("Username & password is incorrect.!!");
        }
        res.cookie('userid',user._id.toString(),{httpOnly:true});
        res.redirect('/manage-books');
    }
    catch(error){
        console.log("Failed to login user.!!", error);
        res.status(500).send('Error logging in');
    }
}

