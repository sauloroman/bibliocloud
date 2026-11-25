import type { Server as HttpServer } from 'node:http';
import cors from 'cors';
import express, { type Express, type Router } from 'express';
import { ErrorHandlerMiddleware } from './middlewares/error-handler.middleware';

export interface ServerOptions {
  port: number;
  routes: Router;
}

export class Server {
  public readonly app: Express = express();
  private readonly port: number;
  private readonly routes: Router;
  private httpServer?: HttpServer;

  constructor(options: ServerOptions) {
    this.port = options.port;
    this.routes = options.routes;
  }

  public start(): void {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    this.app.use(this.routes);

    this.app.use((_req, res) => {
      res.status(404).json({ error: 'Route not found.' });
    });

    this.app.use(ErrorHandlerMiddleware.handle);

    this.httpServer = this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }

  public close(): void {
    this.httpServer?.close();
  }
}
