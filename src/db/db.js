import mongoose from "mongoose";
import config from '../config/config.js';




export const connect = () => {
    mongoose.connect(config.MONGO_URI)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.error('Error connecting to MongoDB:', err);
        });
    }




    export default connect;
