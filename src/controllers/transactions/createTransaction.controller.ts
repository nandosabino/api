import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod"
import { createTransactionSchema } from "../../schemas/transaction.schema";
import prisma from "../../config/prisma";

type CreateTransactionInput = z.infer<typeof createTransactionSchema>;

export const createTransaction = async (
    request: FastifyRequest<{ Body: CreateTransactionInput }>,
    reply: FastifyReply,
): Promise<void> => {
    const userId = "FEKIF4$(*%@"

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }

    try {
        const body = request.body;

        const category = await prisma.category.findFirst({
            where: {
                id: body.categoryId,
                type: body.type,
            },
        });

        if (!category) {
            reply.status(400).send({ error: "Categoria inválida" });
            return;
        }

        const parsedDate = new Date(body.date);

        const newTransaction = await prisma.transaction.create({
            data: {
                ...body,
                userId,
                date: parsedDate,
            },
            include: {
                category: true,
            },
        });

        reply.status(201).send(newTransaction);
    } catch (err: unknown) {
        if (err instanceof Error) {
            reply.log.error(`Erro ao criar transação: ${err.message}`);
        } else {
            reply.log.error(`Erro ao criar transação: ${String(err)}`);
        }
        reply.status(500).send({ error: "Erro interno do servidor" })
    }
};

export default createTransaction;