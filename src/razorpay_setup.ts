import Razorpay from 'razorpay';


export const razorpay=new Razorpay({
    key_id:process.env.RAZOR_KEY as string,
    key_secret:process.env.RAZOR_SECRET as string
})