const mongoose=require('mongoose');

const commentschema=mongoose.Schema({
    content:{
        type:String,
        required:true,
    },
    createdBy:{
        type:mongoose.Schema.ObjectId,
        ref:'user',
    },
    blogId:{
        type:mongoose.Schema.ObjectId,
        ref:'blog'
    }
},{timestamps:true})

const Comment=mongoose.model('comment',commentschema);

module.exports=Comment;