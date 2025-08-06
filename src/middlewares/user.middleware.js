import { body } from "express-validator";
import redis from "../services/redis.services.js";
import userModel from "../models/user.js";


export const registerValidation = [
    body('username')
        .isString()
        .withMessage('Username must be a string')
        .isLength({ min: 3, max: 15 })
        .withMessage('Username must be between 3 and 15 characters long')
        .custom(value => value === value.toLowerCase())
        .withMessage('Username must be in lowercase'),
    
        body('email').isEmail()
        .withMessage('Email must be a valid email address'),
        
    
        body('password')
        .isString( )
        .withMessage('Password must be a string')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
]

export const loginValidation = [
    body('email').isEmail()
    .withMessage('Email must be a valid email address'),

    body('password')
    .isString()
    .withMessage('Password must be a string')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),


]

export const authUser = async (req, res, next) => {
    try {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const isBlacklisted = await redis.get(`blacklist:${token}`);

    if(isBlacklisted){
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const decoded = userModel.verifyToken(token);

    let user = await redis.get(`user:${decoded._id}`);
    if(user){
        user = JSON.parse(user);
    }


    if (!user) {
        user = await userModel.findById(decoded._id);
        if(user){
            delete user._doc.password;
            await redis.set(`user:${decoded._id}`, JSON.stringify(user), 'EX', 60 * 60 * 24);
        }
        else{
            return res.status(401).json({ message: 'Unauthorized' });
        }
       
    }
    req.user = user;
    req.tokenData = {token, decoded};



    return next();

 

} catch (error) {
    return res.status(401).json({ message: 'Unauthorized' });
}

}