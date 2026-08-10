"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const userschema = new mongoose_1.default.Schema({
    userid: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    phone: {
        type: String
    },
    order_id: {
        type: String,
        required: true,
        unique: true
    },
    payment: {
        type: String,
        enum: ['pending', 'done'],
        default: "pending"
    }
}, { timestamps: true });
const user_collection = mongoose_1.default.model("users", userschema);
exports.default = user_collection;
//# sourceMappingURL=schema.js.map