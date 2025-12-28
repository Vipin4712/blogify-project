const mongoose=require('mongoose');
const {randomBytes, createHmac}=require('crypto');
const {validateUser,createUserToken}=require('../services/authentication');

const userschema=new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    salt:{
        type:String,
    },
    password:{
        type:String,
        required:true,
    },
    profileImageUrl:{
        type:String,
        default:('/images/default.webp')
    },
    role :{
        type:String,
        default:'USER',
        enum:['USER','ADMIN'],
    }
},{timestamps:true}); 

userschema.pre('save',function (next){
    const user=this;
    if(!user.isModified('password')) return;

    const salt=randomBytes(16).toString();
    const hashedpassword=createHmac('sha256',salt).update(this.password).digest('hex');
    this.salt=salt;
    this.password=hashedpassword;
})

userschema.static('matchpasswordAndGenerateToken',async function(email,password){
    const user=await this.findOne({email:email});
    if(!user) throw new Error('user not found');

    const salt=user.salt;
    const hashedpassword=user.password;
    const userProvidedPassword=createHmac('sha256',salt).update(password).digest('hex');
    
    if(userProvidedPassword!==hashedpassword) throw new Error('wrong password');
    
    const token=createUserToken(user);
    // const userObj=user.toObject();
    // delete userObj.password;
    // delete userObj.salt;
    return token;
})

const User=mongoose.model('user',userschema);

module.exports=User;