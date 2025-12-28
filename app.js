require('dotenv').config()

const express=require('express');
const ejs=require('ejs');
const path=require('path');
const userRoute=require('./routes/user');
const blogRoute=require('./routes/blog');
const mongoose=require('mongoose');
const cookieParser=require('cookie-parser');
const { checkForAuthentication } = require('./middlewares/authentication');
const Blog=require('./models/blog');

const PORT=process.env.PORT;
const MONGO_URL=process.env.MONGO_URL;

mongoose.connect(MONGO_URL).then(e=>console.log('mongodb connected'));
const app=express();

app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkForAuthentication('token'));
app.use(express.static(path.resolve('./public')));

app.listen(PORT,()=>console.log(`server started with port : ${PORT}`));
app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use('/user',userRoute);
app.use('/blog',blogRoute);

app.get('/',async(req,res)=>{
    const allBlogs=await Blog.find({});
    return res.render('home',{
        blogs:allBlogs,
        user:req.user,
    });
})
