const mongoose=require("mongoose")

const blogSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    releaseData:{
        type:Date,
        required:true

    },rating:{
        type:Number,
        min:0,
        max:10,
        default:0
    },images:{
        type:[String],
        default:[]
    }
},{timestamps:true}
)

const Blog= mongoose.model("Blog",blogSchema)
module.exports= Blog;