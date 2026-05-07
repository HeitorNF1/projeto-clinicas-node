import type { FastifyRequest, FastifyReply } from "fastify";

import UserService from "./UserService.js";

import {
    createUserSchema,
    deleteUserSchema
} from "./UserSchemas.js";

class UserController {

    constructor(
        private userService: UserService = new UserService()
    ) {}

    async getAllUsers(
        request: FastifyRequest,
        reply: FastifyReply
    ) {

        try {

            const users = await this.userService.getAllUsers()

            return reply.send(users)

        } catch (error) {

            return reply.status(500).send({
                error: "Erro ao buscar usuários"
            })

        }
    }

    async createUser(
        request: FastifyRequest,
        reply: FastifyReply
    ) {

        try {

            const validatedData = createUserSchema.parse(request.body)

            const newUser = await this.userService.createUser(validatedData)

            return reply.status(201).send(newUser)

        } catch (error) {

            return reply.status(500).send({
                error: error instanceof Error
                    ? error.message
                    : "Erro ao criar usuário"
            })

        }
    }

    async deleteUser(
        request: FastifyRequest,
        reply: FastifyReply
    ) {

        try {

            const validatedQuery = deleteUserSchema.parse(request.query)

            const deletedUser = await this.userService.deleteUser(validatedQuery)

            return reply.send(deletedUser)

        } catch (error) {

            return reply.status(500).send({
                error: error instanceof Error
                    ? error.message
                    : "Erro ao deletar usuário"
            })

        }
    }
}

export default UserController