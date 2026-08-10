import fastify, { FastifyInstance } from 'fastify';
import { registerslot, verifypayment } from './controller';


export const routes=(fastify:FastifyInstance)=>{
    fastify.post("/",registerslot),
    fastify.post("/verify",verifypayment)
}

export default routes