import { generateCaptionFromImageBuffer } from "../services/ai.services.js";
import { uploadFile } from "../services/cloudStorage.services.js";
import  PostModel  from "../models/post.model.js";
import LikeModel from "../models/likes.model.js";
import CommentModel from "../models/comment.model.js";


export const createPost = async (req, res, next) => {
  try { const imageBuffer = req.file?.buffer;

    if(!imageBuffer){
        return res.status(400).json({
            message: "image is required"
        });
    }

    const [caption, fileData] = await Promise.all([
        generateCaptionFromImageBuffer(imageBuffer),
        uploadFile(imageBuffer)
    ]);
 const newPost = await PostModel.create({
    caption,
    media: fileData,
    author: req.user._id
 });

    console.log(newPost);
    res.status(201).json({
         post: newPost,
        message: "Post created successfully"
     });
    } catch (error) {
       console.log('error', error);
       res.status(500).send("Internal server error");
    }
}

export const getAllPosts = async (req, res, next) => {
    try {
        const limit = req.query.limit || 10;
        const skip = req.query.skip || 0;


        const recentPosts = await PostModel.getRecentPosts(limit, skip);

        res.status(200).json({
            posts: recentPosts,
            message: "Posts fetched successfully"
        });

    }catch(error){
        console.log('error', error);
        res.status(500).send("Internal server error");
    }
}



export const getPostById = async (req, res, next) => {
    try {
        const postId = req.params.postId;

        if(!PostModel.isValidPostId(postId)){
            return res.status(400).json({
                message: "Invalid post id"
            });
        }

        const post = await PostModel.findById(postId).populate('author');

        if(!post){
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(200).json({
            post,
            message: "Post fetched successfully"
        });

    }catch(error){
        console.log('error', error);
        res.status(500).send("Internal server error");
    }


}



export const likePost = async (req, res, next) => {
    try {
        const  postId  = req.params.postId;
        

        if(!PostModel.isValidPostId(postId)){
            return res.status(400).json({
                message: "Invalid post id"
            });
        }

        const post = await PostModel.findById(postId);


        if(!post){
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const isAlreadyLiked = await LikeModel.findOne({
            post: postId, 
            user: req.user._id});

        if(isAlreadyLiked){
            return res.status(200).json({
                message: "Post already liked"
            });
        }

        await LikeModel.create({
            post: postId,
            user: req.user._id
        });

        await post.incrementLikesCount();
      

       res.status(200).json({
        message: "Post liked successfully"
       });
   
    }catch(error){
        console.log('error', error);
        res.status(500).send("Internal server error");
    }

}   



export const removeLikePost = async (req, res, next) => {
    try {
        const  postId  = req.params.postId;
       

        if(!PostModel.isValidPostId(postId)){
            return res.status(400).json({
                message: "Invalid post id"
            });
        }

        const post = await PostModel.findById(postId);


        if(!post){
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const userLikePost = await LikeModel.findOne({
            post: postId,
            user: req.user._id
        });

        if(!userLikePost){
            return res.status(400).json({
                message: "Post not liked by user"
            });
        }

        await LikeModel.findOneAndDelete(
            {
                post: postId,
                user: req.user._id
            }
        );
        await post.decrementLikesCount();

        res.status(200).json({
            message: "Post unliked successfully"
        });
       


    }catch(error){
        console.log('error', error);
        res.status(500).send("Internal server error");
    }

}



export const commentOnPost = async (req, res,) => {

    try {

        let comment= null;

        const {post,text,parentComment} = req.body;


        const currentPost = await PostModel.findById(post);

        if(!currentPost){
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if(parentComment){
            const isParentCommentExists = await CommentModel.findById(parentComment);   

            comment = isParentCommentExists;
            if(!isParentCommentExists){
                return res.status(404).json({
                    message: "Parent comment not found"
                });
            }
        }

        const newComment = await CommentModel.create({
            post,
            text,
            parentComment : comment.parentComment || parentComment ,
            user: req.user._id
        });

        await currentPost.incrementCommentsCount();

        res.status(200).json({
            message: "Comment added successfully",
            comment: newComment
        });


    } catch(error){
        console.log('error', error);
        res.status(500).send("Internal server error");
    }
}