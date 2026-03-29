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

    const user = await User
        .findOne({
            email
        })
        .select('+password')


    if(!user || !user.password !== password) {
        res.status(400).json({
            success : false,
            message : "invalid credentials"
        })
    }
    
}

export default {
    signup,
    signin
}


// mongodb password DwZJemQJcLcuDQlE  user mdfaizan35609 P1ZUlG4OWGL331H4