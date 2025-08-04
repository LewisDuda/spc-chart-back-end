import { Request, Response, NextFunction } from 'express';
import chalk from 'chalk';

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const { method, url, ip } = req;
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const statusColor = res.statusCode >= 400 ? chalk.red : chalk.green;
    const methodColor = (() => {
      switch (method) {
        case 'GET': return chalk.cyan(method);
        case 'POST': return chalk.green(method);
        case 'PUT': return chalk.yellow(method);
        case 'DELETE': return chalk.red(method);
        default: return chalk.white(method);
      }
    })();

    console.log(
      `[${chalk.gray(timestamp)}] ${methodColor} ${chalk.magenta(url)} - IP: ${chalk.blue(ip)} - Status: ${statusColor(res.statusCode.toString())}`
    );
  });

  next();
};
