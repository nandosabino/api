import app from "./app.js";
import { prismaConnect } from "./config/prisma.js";
import { initializedGlobalCategories } from "./services/globalCategories.service";
import { env } from "./config/env.js";

const PORT = env.PORT;

const startServer = async () => {
    try {
        await prismaConnect();
        await initializedGlobalCategories();

        await app.listen({ port: PORT });
        console.log(`🚀 Servidor rodando na porta ${PORT}`);
    } catch (err) {
        console.error("Erro ao iniciar servidor", err);
        process.exit(1);
    }
}
startServer()