import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../../config/prisma";
import type { GetTransactionsQuery } from "../../schemas/transaction.schema";
import type { TransactionFilter } from "../../types/transaction.types";
import dayjs from "dayjs";

export const getTransactions = async (
    request: FastifyRequest<{ Querystring: GetTransactionsQuery }>,
    reply: FastifyReply,
): Promise<void> => {
    const userId = "FEKIF4$(*%@";

    if (!userId) {
        reply.status(401).send({ error: "Usuário não autenticado" });
        return;
    }

    const { month, categoryId, year, type } = request.query;

    const filters: TransactionFilter = { userId };

    if (month && year) {
        const startDate = dayjs(`${year}-${month}-01`).startOf("month").toDate();
        const endDate = dayjs(startDate).endOf("month").toDate();
        filters.date = { gte: startDate, lte: endDate };
    }

    if (type) {
        filters.type = type;
    }

    if (categoryId) {
        filters.categoryId = categoryId;
    }

    try {
        const transactions = await prisma.transaction.findMany({
            where: filters,
            orderBy: { date: 'desc' },
            include: {
                category: {
                    select: {
                        color: true,
                        name: true,
                        type: true
                    },
                },
            },
        });

        reply.send(transactions)
    } catch (err: unknown) {
        if (err instanceof Error) {
            request.log.error({ err }, "Erro ao trazer transações");
        } else {
            request.log.error({ err }, "Erro desconhecido ao trazer transações");
        } reply.status(500).send({ error: "Erro do servidor" })
    }
};