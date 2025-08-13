const mongoose=require('mongoose')
const crypto=require('crypto');
const { createToken } = require('../services/auth');


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    salt:{
        type:String,
        
    }
},{timestamps:true});

userSchema.pre("save",function(next){
    const user=this;
    if(!user.isModified('password')){
        return next();
    }
    user.salt=crypto.randomBytes(16).toString('hex');
    const hashedPassword=crypto.createHmac("sha256",user.salt).update(user.password).digest('hex')
    user.password=hashedPassword;
    return next();
})


userSchema.statics.verifyUserAndGenerateToken = async function (
  email,
  password
) {
  const user = await this.findOne({ email })
  console.log(user)
  if (!user) {
    throw new Error('Invalid email or Password')
  }

  const newHashedPassword = crypto
    .createHmac('sha256', user.salt)
    .update(password)
    .digest('hex')
  if (user.password !== newHashedPassword) {
    throw new Error('Invalid email or Password')
  }

  const token = createToken(user)
  console.log(token)
  return token
}

const User=mongoose.model("users",userSchema);

module.exports=User;