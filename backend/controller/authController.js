import User from "../model/user.model.js";
import emailValidator from "email-validator";



const signup = async (req,res,next) => {
    const {name,email,password,confirmPassword} = req.body;
    console.log(name,email,password,confirmPassword);
    // database me  strore karna

    if(!name || !email || !password || !confirmPassword) {
        return res.status(400).json({
            success : false,
            message : "Every field is required"
        })
    }

    const validEmail = emailValidator.validate(email);
    if(!validEmail) {
        return res.status(400).json({
            success : false,
            message : "invalid email provide valid email id"
        })
    }

    if(password !== confirmPassword) {
        return res.status(400).json({
            success : false,
            message : "password and confirmPassword doesn't match"
        })
    }
    try {
        const userInfo = User(req.body);
        const result = await userInfo.save();
        return res.status(200).json({
            succuess : true,
            data : result
        });
    } catch (err) {
        if(err.code === 11000) {
            return res.status(400).json({
                success : false,
                message : 'Account already exits with provided email id'
            })
        }
        return res.status(400).json({
            success : false,
            message : err.message
        })
    }
}
 
const signin = async (req,res) => {
    const {email, password} = req.body;
    if(!email || !password) {
        return res.status(400).json({
            success : false,
            message : "Every field is mandatory"
        })
    }

    try {
        const user = await User
            .findOne({
                email
            })
            .select('+password')
    
    
        if(!user || user.password !== password) {
            return res.status(400).json({
                success : false,
                message : "invalid credentials"
            })
        }
    
        const token = user.jwtToken();
        user.password = undefined;
    
        const cookiesOption = {
            maxAge : 24*60*60*1000,
            httpOnly : true
        };
    
        res.cookie("token",token, cookiesOption);
        res.status(200).json({
            success : true,
            data : user
        })
    
    } catch (error) {
        res.status(400).json({
            success : false,
            message : error.message

        })
    }
}
    const getUser = async (req,res,next) => {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }

        try {
            const user = await User.findById(userId);
            return res.status(200).json({
                success : true,
                data : user
            })
        }
        catch(err) {
            return res.status(400).json({
                success : false,
                message : err.message
            })
        }
    }
    
    const logout = (req,res) => {
        try {
            const cookieOption = {
                expire : new Date(),
                httpOnly : true
            };
            res.cookie("token",null,cookieOption);
            res.status(200).json({
                success : true,
                message : "Logged Out"
            })
        }
        catch(err) {
            res.status(400).json({
                success : true,
                message : err.message
            })
        }
    }

export default {
    signup,
    signin,
    getUser,
    logout
}


// mongodb password DwZJemQJcLcuDQlE  user mdfaizan35609 P1ZUlG4OWGL331H4