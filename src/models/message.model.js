import mongoose from "mongoose";





const messageSchema = new mongoose.Schema({
  

    text: {
        type: String,
        required: [true, "Message is required"],
        trim: true,
        minlength: [1, "Message must be at least 1 character long"],
        maxlength: [1000, "Message must be at most 1000 characters long"],
    },


    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Sender is required"],
    },

    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Receiver is required"],
    },


})


const MessageModel = new mongoose.model("Message", messageSchema);


export default MessageModel;