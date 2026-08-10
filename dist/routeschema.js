"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routeschema = void 0;
exports.routeschema = `
type datatype{
    name:String,
    email:String,
    age:String
}


type Mutation{
    postuser(name:String!,email:String!,age:String!):datatype
}

type Query{
    getuserdata:[datatype!]!
}

type Subscription{
    getlive:datatype
}

`;
//# sourceMappingURL=routeschema.js.map