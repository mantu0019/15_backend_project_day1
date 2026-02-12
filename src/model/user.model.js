const mongoose = require("mongoose")
 

const userSchema = new mongoose.Schema({
  
username:{
    type:String,
    unique:[true,"user name already eaxists"],
    required:[true,"user name is required"]
},
email:{
    type:String,
    unique:[true,"email already exists"],
    required:[true,"email is required"] 
      }
,
password:{
    type:String,
    required:[true,"password is "]
} ,
bio:String,

Profileimg:{
    type:String,
    default:"https://ik.imagekit.io/atuzkttsn/default.jpg"
}     
 

})


const userModel = mongoose.model("instaData",userSchema);


module.exports = userModel;