import mongoose from "mongoose";

const userschema=new mongoose.Schema({
userid:{
type:String,
required:true,
unique:true
},


name:{
    type:String,
   required:true
},

email:{
    type:String,
    unique:true,
    required:true
},

phone:{
    type:String
},

order_id:{
    type:String,
    required:true,
    unique:true
},

payment:{
    type:String,
    enum:['pending','done'],
    default:"pending"
}



},{timestamps:true})

const user_collection=mongoose.model("users",userschema)
export default user_collection