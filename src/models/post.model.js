import mongoose from "mongoose";





const postSchema = new mongoose.Schema({
    caption: {
        type: String,
       
    },
    media: {
        type: Object,
        required:[true, "Media is required"],
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Author is required"],
    },
    likesCount: {
        type: Number,
        default: 0,
    },
    commentsCount: {
        type: Number,
        default: 0,
    },
  
   
},
{
    timestamps: true,
}

)

postSchema.statics.getAuthorPosts = async function(authorId){

    if(!authorId){
        throw new Error("Author ID is required");
    }

    const posts = await this.find({author: authorId}).populate("author", "name email");
    return posts;

}


postSchema.methods.updateCaption = async function(Caption){

    this.caption = Caption;
    await this.save();

    return this;


}


postSchema.statics.getRecentPosts = async function(limit, skip = 0 ){

    if(!limit){
        throw new Error("Limit is required");
    }


    const posts = await this.find().sort({createdAt: -1})
    .limit(limit>10?10:limit)
    .skip(skip)
    .populate('author');

    return posts;

}

postSchema.statics.isValidPostId = async function(postId){
    const post = await this.findById(postId);
    if(!post){
        throw new Error("Post not found");
    }
    const isValidPostId = mongoose.Types.ObjectId.isValid(postId);

    return isValidPostId;

}

postSchema.methods.incrementLikesCount = async function(){
    this.likesCount+=1;
    await this.save();
    return this;
}

postSchema.methods.decrementLikesCount = async function(){
    this.likesCount-=1;
    await this.save();
    return this;
}

postSchema.methods.incrementCommentsCount = async function(){
    this.commentsCount+=1;
    await this.save();
    return this;
}


postSchema.methods.decrementCommentsCount = async function(){
    this.commentsCount-=1;
    await this.save();
    return this;
}


const postModel = mongoose.model("Post", postSchema);

export default postModel;
