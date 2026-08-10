"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifypayment = exports.registerslot = void 0;
const schema_1 = __importDefault(require("./schema"));
const zod_1 = __importDefault(require("zod"));
const razorpay_setup_1 = require("./razorpay_setup");
const crypto_1 = __importDefault(require("crypto"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const userschema = zod_1.default.object({
    name: zod_1.default.string().min(3, "Name must be atleast three character"),
    email: zod_1.default.string().email("Invalid email format"),
    phone: zod_1.default.string().min(10, "Phone number must be atleast 10 digit")
});
const registerslot = async (req, resp) => {
    const result = userschema.safeParse(req.body);
    if (!result.success) {
        return resp.status(400).send({ success: false, message: "Validation error", error: result.error.flatten().fieldErrors });
    }
    const { name, email, phone } = result.data;
    try {
        const payment = {
            amount: 25000,
            currency: "INR",
            receipt: "carpenter"
        };
        const order = await razorpay_setup_1.razorpay.orders.create(payment);
        const id = crypto_1.default.randomBytes(3).toString("hex");
        const userid = name + "_" + id;
        await schema_1.default.create({ userid, name, email, phone, order_id: order.id });
        return resp.status(200).send({ success: true, message: "registered", orderid: order.id, amount: 25000, currency: "INR" });
    }
    catch (err) {
        return resp.status(400).send({ success: false, message: err });
    }
};
exports.registerslot = registerslot;
const verifypayment = async (req, resp) => {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
    console.log(razorpay_payment_id, razorpay_order_id, razorpay_signature);
    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
        return resp.status(400).send({ success: false, message: "ID is not there" });
    }
    const secret = process.env.RAZOR_SECRET;
    const bodytext = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedsign = crypto_1.default.createHmac("sha256", secret).update(bodytext.toString()).digest("hex");
    const isauth = expectedsign === razorpay_signature;
    if (isauth) {
        await schema_1.default.updateOne({ order_id: razorpay_order_id }, { $set: { payment: "done" } });
        return resp.status(200).send({ success: true, message: "payment success" });
    }
    else {
        return resp.status(400).send({ success: false, message: "Payment failed" });
    }
};
exports.verifypayment = verifypayment;
//# sourceMappingURL=controller.js.map