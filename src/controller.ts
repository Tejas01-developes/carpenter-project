import { FastifyReply, FastifyRequest } from "fastify";
import user_collection from "./schema";
import z from "zod";
import { razorpay } from "./razorpay_setup";
import crypto from 'crypto'
import dotenv from 'dotenv';
dotenv.config()


const userschema=z.object({
    name:z.string().min(3,"Name must be atleast three character"),
    email:z.string().email("Invalid email format"),
    phone:z.string().min(10,"Phone number must be atleast 10 digit")

})

export const registerslot=async(req:FastifyRequest,resp:FastifyReply)=>{
 const result=userschema.safeParse(req.body)

 if(!result.success){
    return resp.status(400).send({success:false,message:"Validation error",error:result.error.flatten().fieldErrors})
 }
const{name,email,phone}=result.data
 try{
    const payment={
        amount:25000,
        currency:"INR",
        receipt:"carpenter"
    }
    const order=await razorpay.orders.create(payment)
    const id=crypto.randomBytes(3).toString("hex")
    const userid=name + "_" + id
    await user_collection.create({userid,name,email,phone,order_id:order.id})
    return resp.status(200).send({success:true,message:"registered",orderid:order.id,amount:25000,currency:"INR"})
}catch(err){
    return resp.status(400).send({success:false,message:err})
}
}


export const verifypayment=async(req:FastifyRequest,resp:FastifyReply)=>{
const{razorpay_payment_id,razorpay_order_id,razorpay_signature}=req.body as {
    razorpay_payment_id:string,
    razorpay_order_id:string,
    razorpay_signature:string
}
console.log(razorpay_payment_id,razorpay_order_id,razorpay_signature)
if(!razorpay_payment_id || !razorpay_order_id || !razorpay_signature){
    return resp.status(400).send({success:false,message:"ID is not there"})
}
const secret=process.env.RAZOR_SECRET as string
const bodytext=razorpay_order_id + "|" + razorpay_payment_id
const expectedsign=crypto.createHmac("sha256",secret).update(bodytext.toString()).digest("hex")

const isauth= expectedsign === razorpay_signature

if(isauth){
await user_collection.updateOne({order_id:razorpay_order_id},{$set:{payment:"done"}})

return resp.status(200).send({success:true,message:"payment success"})
}else{
    return resp.status(400).send({success:false,message:"Payment failed"})
}
}