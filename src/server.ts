import chalk from 'chalk';
import app from './app';
import { env } from '@config/env.config';


const PORT = env.server_port || 3000;

app.listen(PORT, () => {
  console.log(chalk.green(`[Server] Listening at http://localhost:${PORT}`));
});