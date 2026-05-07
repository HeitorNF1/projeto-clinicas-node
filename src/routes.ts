import type { FastifyInstance, FastifyPluginOptions, FastifyReply, FastifyRequest } from "fastify";
import UserController from "./modules/user/UserController.js";
export async function routes(fastify:FastifyInstance, options:FastifyPluginOptions){

    fastify.get("/users", async(request: FastifyRequest, reply: FastifyReply)=>{
        return new UserController().getAllUsers(request,reply)
    })

    fastify.post("/user", async (request:FastifyRequest, reply:FastifyReply)=>{
        return new UserController().createUser(request,reply)
    })

    fastify.delete("/user", async(request:FastifyRequest, reply:FastifyReply)=>{
        return new UserController().deleteUser(request,reply)
    })

    
}