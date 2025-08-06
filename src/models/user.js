import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from "../config/config.js";


const userSchema = new mongoose.Schema({
    username: { 
        type: String,
        required: [true, 'Username is required'],
        unique: [true, 'Username already exists'],
        trim: true,
        lowercase: true,
        minlength: [3, 'Username must be at least 3 characters long'],
         maxlength: [15, 'Username must be at most 15 characters long']
    },


  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: [true, 'Email already exists'],
    trim: true,
    lowercase: true,
    minlength: [5, 'Email must be at least 5 characters long'],
     maxlength: [40, 'Email must be at most 4 characters long']
    },


    profileImage: {
        type: String,
        default: 'https://www.shutterstock.com/image-vector/user-profile-icon-vector-avatar-600nw-2247726673.jpg'
    },


    password: {
        type: String,
        select: false,
      
    },
})

userSchema.statics.hashPassword = async function(password) {
    if (!password) {
        throw new Error('Password is required');
    }
   
    const salt = await bcrypt.genSalt(10);
    return  bcrypt.hash(password, salt);
}

userSchema.methods.comparePassword = async function(password) {
    if (!password) {
        throw new Error('Password is required');
    }
    if (!this.password) {
        throw new Error('Password is not set for this user');
    }
    return  bcrypt.compare(password, this.password);
}

userSchema.methods.generateToken = function() {
    const token = jwt.sign(
        { _id: this._id,
            username: this.username,
            email: this.email,
            
         },
         config.JWT_SECRET, 
         {
        expiresIn: config.JWT_EXPIRES_IN,
 });
    return token;
}

userSchema.statics.verifyToken = function(token) {
    if (!token) {
        throw new Error('Token is required');
    }
    return jwt.verify(token, config.JWT_SECRET);
}

const userModel = mongoose.model('User', userSchema);
 




export default userModel;
