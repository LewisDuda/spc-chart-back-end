import { Request, Response, NextFunction } from 'express';
import chalk from 'chalk';

export interface CustomError extends Error {
  status?: number;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.log(
    chalk.red(`[Error] ${req.method} ${req.url} -> ${status} - ${message}`)
  );

  res.status(status).json({ error: message });
};
