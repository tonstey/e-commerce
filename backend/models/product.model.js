import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    price: {type: Number, required: true},
    imageLink: {type: String, default: ""},
    description:{type: String, required:true},
    tag: {type: String, default: "All"},
    ratings: {  type: Map, 
                of: new mongoose.Schema({
                    name: {type: String, required: true},
                    rating: {type: Number, required: true},
                }), 
                default: {}
             },
}, {
    timestamps: true
})

const Product = mongoose.model("Product", productSchema)

export default Product