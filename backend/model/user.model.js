import mongoose from 'mongoose';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const { Schema } = mongoose;

const userSchema = new Schema({
    name: {
        type: String,
        required: [true, 'user name is required'],
        minLength: [5, 'Name must be at least 5 char'],
        maxLength: [50, 'Name must be less than 50 char'],
        trim: true
        // age : Number
    },
    email: {
        type: String,
        required: [true, 'user email is required'],
        unique: true,
        lowercase: true,
        unique: [true, 'already registered']
    },
    password: {
        type: String,
        select: false
    },
    forgotPasswordToken: {
        type: String
    },
    forgotPasswordExpiryDate: {
        type: Date
    }
}, { timestamps: true });

userSchema.pre('save', async function() {
    if(!this.isModified('password')) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
})
userSchema.methods = {
    jwtToken() {
        return jwt.sign(
            {id: this._id,email: this.email},
            process.env.SECRET,
            {expiresIn : '24h'}
        )
    }
}

const User = mongoose.model("User", userSchema);

export default User;