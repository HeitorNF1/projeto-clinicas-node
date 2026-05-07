import { z } from "zod";

/*
|--------------------------------------------------------------------------
| CREATE USER
|--------------------------------------------------------------------------
*/

export const createUserSchema = z.object({
    name: z
        .string()
        .min(3, "O nome deve ter pelo menos 3 caracteres"),

    email: z
        .string()
        .email("Email inválido"),

    senha: z
        .string()
        .min(6, "A senha deve ter pelo menos 6 caracteres")
})

export type CreateUserBody = z.infer<typeof createUserSchema>


/*
|--------------------------------------------------------------------------
| DELETE USER
|--------------------------------------------------------------------------
*/

export const deleteUserSchema = z.object({
    id: z
        .string()
        .uuid("ID inválido")
})

export type DeleteUserQuery = z.infer<typeof deleteUserSchema>