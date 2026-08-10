"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolver = void 0;
const schema_1 = __importDefault(require("./schema"));
const sub = "ABCD";
exports.resolver = {
    Mutation: {
        postuser: async (parent, args, ctx) => {
            const { name, email, age } = args;
            await schema_1.default.create({ name, email, age });
            const dta = {
                name: name,
                email: email,
                age: age
            };
            ctx.pubsub.publish({
                topic: sub,
                payload: {
                    getlive: dta
                }
            });
            return dta;
        }
    },
    Query: {
        getuserdata: async (parent, args, ctx) => {
            const res = await schema_1.default.find();
            return res;
        }
    },
    Subscription: {
        getlive: {
            subscribe: (args, parent, ctx) => {
                return ctx.pubsub.subscribe(sub);
            }
        }
    }
};
//# sourceMappingURL=resolver.js.map