import userModel  from "../models/user.js";
import MessageModel from "../models/message.model.js";
import { validationResult } from "express-validator";
import * as userService from "../services/user.service.js";
import redis from "../services/redis.services.js";




export const createUserController = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password } = req.body;

  try {
    const user = await userService.createUser({ username, email, password });
    const token = user.generateToken();

    return res.status(201).json({ user, token });
  } catch (error) {
    console.error("Error creating user:", error.message);
    return res.status(500).send(error.message);
  }
};



export const loginUserController = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const user = await userService.loginUser({ email, password });

    const token = user.generateToken();
    return res.status(200).json({ user, token });

  } catch (error) {
    console.error("Error logging in user:", error.message);
    return res.status(401).send(error.message);
  }
}


export const logoutUserController = async (req, res) => {
  
 await redis.set(`blacklist:${req.tokenData.token}`, true, 'EX', 60 * 60 * 24)

  res.send('Logged out');


}

export const getMessagesController = async (req, res) => {

  try {
    const messages = await MessageModel.find({
      $or: [
        { 
          sender: req.user._id,
          receiver: req.query.userId
         } ,
         
        { 
          sender: req.query.userId,
           receiver: req.user._id 
          }
      ]
    })

    res.status(200).json({
       messages,
       messageCount: messages.length,
       message: "Messages fetched successfully"

    });

  } catch (error) {
    console.error("Error getting messages:", error.message);
    res.status(500).send("Internal server error");
  }

}