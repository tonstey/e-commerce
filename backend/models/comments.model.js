import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    productID: {type: mongoose.Schema.ObjectId, required: true},
    userID: {type: mongoose.Schema.ObjectId, required: true},
    anonymous: {type: Boolean, required: true},
    rating: {type: Number, required: true}, 
    reviewName: {type: String, required: true},
    reviewDescription: {type: String, required: true}, 
    reviewDate: {type: Date, default: Date.now()},
}, {
    timestamps: true,
})

const Comment = mongoose.model("Comment", commentSchema)

export default Comment