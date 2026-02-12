const userModel = require("../model/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");



async function registerController(req,res){

  const {username,email,password,bio,Profileimg} = req.body;

  const isEmailExists = await userModel.findOne({email});

  if(isEmailExists){
    
    return res.status(409).json({
        message:"this email is already exists"
    }) 

  }
  
  const hash = crypto.createHash("md5").update(password).digest("hex");


  const user = await userModel.create({
    username,email,password:hash,bio,Profileimg

  })

const token = jwt.sign({
    id:user._id,
    email:user.email
},process.env.JWT_SECRET,{expiresIn:"1d"});



res.cookie("jwt_token",token);
 
res.status(201).json({
    message:"user register successfully",
    user:{
       username:user.username,
       email:user.email,
       bio:user.bio,
       Profileimg:user.Profileimg

    },
    token
})
 
}


async function loginController(req,res){

const {username,password,email} = req.body;

 const user = await userModel.findOne({
  $or:[
    {
      username:username
    },
    {email:email}
  ]
 })


if(!user){
  return(404).json({
    message:'your not found'
  })
}
 
const hash = crypto.createHash("md5").update(password).digest("hex");
 
const  passMatch = user.password === hash;

if(!passMatch){
return res.status(202).json({
  message:"your pass is incorrect"
})


}


const token = jwt.sign({
  id:user._id,

},process.env.JWT_SECRET,{expiresIn:"1d"})


res.cookie("jwt_token",token);

res.status(201).json({
  message:"user logged in successfully",
  user:{
    username:user.username,
    email:user.email,
    bio:user.bio,
    Profileimg:user.Profileimg
  }
  ,
})

 
}




module.exports = {
    registerController,
    loginController
}