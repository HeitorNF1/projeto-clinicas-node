import prismaClient from "../../prisma/index.js";

interface CreateUser {
    name: string
    email: string
    senha: string
}

class UserRepository {

    async findAllUsers() {
        return prismaClient.user.findMany()
    }

    async createUser({ name, email, senha }: CreateUser) {
        return prismaClient.user.create({
            data: {
                name,
                email,
                senha
            }
        })
    }

    async findUserById(id: string) {
        return prismaClient.user.findUnique({
            where: {
                id
            }
        })
    }

    async deleteUser(id: string) {
        return prismaClient.user.delete({
            where: {
                id
            }
        })
    }
}

export default UserRepository