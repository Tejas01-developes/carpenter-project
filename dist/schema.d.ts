import mongoose from "mongoose";
declare const user_collection: mongoose.Model<{
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    userid: string;
    name: string;
    email: string;
    order_id: string;
    payment: "pending" | "done";
    phone?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default user_collection;
//# sourceMappingURL=schema.d.ts.map