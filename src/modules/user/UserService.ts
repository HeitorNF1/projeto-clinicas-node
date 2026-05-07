import UserRepository from "./UserRepository.js";
import bcrypt from "bcrypt";

interface CreateUser {
    name: string
    email: string
    senha: string
}

class UserService {

    constructor(
        private userRepository: UserRepository = new UserRepository()
    ) {}

    async getAllUsers() {

        const users = await this.userRepository.findAllUsers()

        return users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email
        }))
    }

    async createUser({ name, email, senha }: CreateUser) {

        const hashedPassword = await bcrypt.hash(senha, 10)

        const newUser = await this.userRepository.createUser({
            name,
            email,
            senha: hashedPassword
        })

        return {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }
    }

    async deleteUser({ id }: { id: string }) {

        const findUser = await this.userRepository.findUserById(id)

        if (!findUser) {
            throw new Error("Cliente nao encontrado")
        }

        await this.userRepository.deleteUser(id)

        return {
            message: "usuario deletado"
        }
    }
}

export default UserService