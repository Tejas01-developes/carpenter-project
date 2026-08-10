"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.razorpay = void 0;
const razorpay_1 = __importDefault(require("razorpay"));
exports.razorpay = new razorpay_1.default({
    key_id: process.env.RAZOR_KEY,
    key_secret: process.env.RAZOR_SECRET
});
//# sourceMappingURL=razorpay_setup.js.map