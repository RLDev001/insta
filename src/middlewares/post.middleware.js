import multer from "multer";
import mongoose from "mongoose";
import { body, validationResult } from "express-validator";

const storage = multer.memoryStorage();
const upload = multer({storage: storage, 
    limits: {
        fileSize: 1024 * 1024 * 5, // 5MB
    }
});

export const handleFileUpload = upload.single("image");

export const validateComment = [
    body("post")
    .notEmpty()
    .withMessage("post is required")
    .custom((postId) =>{
        return mongoose.Types.ObjectId.isValid(postId);

    }).withMessage("Invalid post id"),

    body("text")
    .notEmpty().withMessage("text is required"),

    body("parentComment").optional()
    .custom((parentCommentId) =>{
        return mongoose.Types.ObjectId.isValid(parentCommentId);
    }).withMessage("Invalid parent comment id"),

    (req, res, next) =>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors: errors.array()});
        }
       return next();
    }




    
]




