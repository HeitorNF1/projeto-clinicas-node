import type { FastifyRequest , FastifyReply} from "fastify";
import UserService from "./UserService.js";


class UserController{
    async getAllUsers(reply: FastifyReply){
        const userService = new UserService()

        const users = await userService.getAllUsers()

        reply.send(users)


    }

    async createUser(request:FastifyRequest, reply:FastifyReply){
        const {name, email, senha} = request.body as {name:string, email:string, senha:string}

        const userService = new UserService()

        const newUser = await userService.createUser({name,email,senha})

        reply.send(newUser)
    }

    async deleteUser(request:FastifyRequest, reply:FastifyReply){
        const {id} = request.query as {id:string}

        const userService = new UserService();

        const deleteUser = await userService.deleteUser({id});

        reply.send(deleteUser);
    }
}

export default UserController