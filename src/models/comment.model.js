import mongoose from "mongoose";



const commentSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: [true, "Post is required"],
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User is required"],
    },
    text: {
        type: String,
        required: [true, "Text is required"],
    },
    parentComment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
        
    },
    
},
{
    timestamps: true,
})


const commentModel = mongoose.model("Comment", commentSchema);

export default commentModel;