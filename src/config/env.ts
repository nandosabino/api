import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().default(3001),
    DATABASE_URL: z.string().url("DATABASE_URL é inválida"),
    NODE_ENV: z.enum(["dev", "test", "production"]).default("dev")
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error("🚨 Variáveis de ambiente INVÁLIDAS");
    process.exit(1);
}

export const env = _env.data