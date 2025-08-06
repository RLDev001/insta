import { v2 as cloudinary } from 'cloudinary';
import config from '../config/config.js';
import { Readable } from 'stream';

   // Configuration
cloudinary.config({ 
        cloud_name:config.CLOUDINARY_CLOUD_NAME, 
        api_key:config.CLOUDINARY_API_KEY, 
        api_secret:config.CLOUDINARY_API_SECRET,
    });


export const uploadFile = async (fileBuffer) => {
    return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream({ folder: "instagram" },
         (err,fileData) => {

    resolve({
        url: fileData.url,
        public_id: fileData.public_id,
        asset_id: fileData.asset_id,
        format: fileData.format,
    });


    })
    Readable.from(fileBuffer).pipe(uploadStream);
})


}