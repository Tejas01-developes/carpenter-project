interface argstype {
    name: string;
    email: string;
    age: string;
}
export declare const resolver: {
    Mutation: {
        postuser: (parent: argstype, args: any, ctx: any) => Promise<{
            name: any;
            email: any;
            age: any;
        }>;
    };
    Query: {
        getuserdata: (parent: any, args: any, ctx: any) => Promise<any[]>;
    };
    Subscription: {
        getlive: {
            subscribe: (args: any, parent: any, ctx: any) => any;
        };
    };
};
export {};
//# sourceMappingURL=resolver.d.ts.map