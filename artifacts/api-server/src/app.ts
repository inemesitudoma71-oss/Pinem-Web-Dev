import express, { type Express } from "express";
import cors from "cors";
import pinoHttpImport, { type Options } from "pino-http";
import type { IncomingMessage, ServerResponse } from "node:http";
import router from "./routes";
import { logger } from "./lib/logger";

// pino-http uses `export =` which can land as a non-callable namespace under
// certain module resolvers (e.g. Vercel's build). Cast to the known call signature.
const pinoHttp = pinoHttpImport as unknown as (
  opts?: Options,
) => ReturnType<typeof pinoHttpImport>;

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req: IncomingMessage & { id?: unknown }) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res: ServerResponse) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
