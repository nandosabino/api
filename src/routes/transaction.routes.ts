import type { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { createTransaction } from "../controllers/transactions/createTransaction.controller";
import { createTransactionSchema } from "../schemas/transaction.schema"; // só importa esse
import { getTransactions } from "../controllers/transactions/getTransactions.controller";

type CreateTransactionRouteBody = {
    description: string;
    amount: number;
    date: Date;
    categoryId: string;
    type: "expense" | "income";
};

const transactionRoutes = async (fastify: FastifyInstance) => {

    // Criação
    fastify.post(
        "/",
        async (
            req: FastifyRequest<{ Body: CreateTransactionRouteBody }>,
            reply: FastifyReply
        ) => {
            const parsed = createTransactionSchema.safeParse(req.body);

            if (!parsed.success) {
                const formatted = parsed.error.flatten();
                const firstError =
                    Object.values(formatted.fieldErrors)[0]?.[0] ||
                    "Validação inválida";
                reply.status(400).send({ error: firstError });
                return;
            }

            return createTransaction(req, reply);
        }
    );

    // Buscar todas só pelo userId
    fastify.get("/", getTransactions);
};

export default transactionRoutes;
