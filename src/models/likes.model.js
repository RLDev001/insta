import mongoose from "mongoose";



const likeSchema = new mongoose.Schema({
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
},
{
    timestamps: true,
}
);

const likeModel = mongoose.model("Like", likeSchema);







export default likeModel;
