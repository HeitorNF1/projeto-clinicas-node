import UserRepository from "./UserRepository.js";
import bcrypt from "bcrypt";

interface CreateUser {
    name: string
    email: string
    senha: string
}

class UserService {

    private userRepository = new UserRepository()

    async getAllUsers() {
        return this.userRepository.findAllUsers()
    }

    async createUser({ name, email, senha }: CreateUser) {

    const hashedPassword = await bcrypt.hash(senha, 10)

    return this.userRepository.createUser({
        name,
        email,
        senha: hashedPassword
    })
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