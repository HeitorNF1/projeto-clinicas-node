import prismaClient from "../../prisma/index.js";

interface CreateUser{
    name:string
    email:string
    senha:string
}
class UserService{

    async getAllUsers(){
        const users = await prismaClient.user.findMany()

        return users
    }

    async createUser({name, email ,senha}: CreateUser){

        const newUser = await prismaClient.user.create({
            "data":{
            name,
            email,
            senha
        }})

        return newUser
    }

    async deleteUser({id}:{id:string}){
        const findUser = await prismaClient.user.findFirst({
            where:{
                id:id
            }
        })

        if (!findUser){
            return new Error("Cliente nao encontrado")
        }

        await prismaClient.user.delete({where:{id:findUser.id}})

        return {message:"usuario deletado"}
    }
}

export default UserService