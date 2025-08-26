import { z } from "zod"
import { ObjectId } from "mongodb"

const isValidObjectId = (id: string): boolean => ObjectId.isValid(id);

export const createTransactionSchema = z.object({
    description: z.string().min(1, "Descrição obrigatória"),
    amount: z.number().positive("Valor deve ser positivo"),
    date: z.coerce.date().refine((val) => !isNaN(val.getTime()), {
        message: "Data inválida",
    }),
    categoryId: z.string().refine(isValidObjectId, {
        message: "Categoria inválida",
    }),
    type: z.enum(["expense", "income"]),
});

export const getTransactionsSchema = z.object({
    month: z.string().optional(),
    year: z.string().optional(),
    type: z.enum(["expense", "income"]).optional(),
    categoryId: z.string().refine(isValidObjectId, {
        message: "Categoria inválida",
    }).optional(),
});

export type GetTransactionsQuery = z.infer<typeof getTransactionsSchema>