import chalk from 'chalk';

const tag = chalk.bgGray.white.bold(' LOG ');

export const logger = {
	info: (message: string) => {
		console.log(`${tag} ${chalk.cyan('[INFO]')} ${message}`);
	},

	warn: (message: string) => {
		console.warn(`${tag} ${chalk.yellow('[WARN]')} ${message}`);
	},

	error: (message: string) => {
		console.error(`${tag} ${chalk.red('[ERROR]')} ${message}`);
	},

	success: (message: string) => {
		console.log(`${tag} ${chalk.green('[SUCCESS]')} ${message}`);
	},

	http: (method: string, url: string, status: number, time: number) => {
		const methodColor =
			{
				GET: chalk.green,
				POST: chalk.blue,
				PUT: chalk.yellow,
				DELETE: chalk.red,
			}[method.toUpperCase()] || chalk.white;

		const statusColor =
			status >= 500 ? chalk.red : status >= 400 ? chalk.yellow : status >= 300 ? chalk.cyan : chalk.green;

		console.log(
			`${chalk.gray('[HTTP]')} ${methodColor(method)} ${chalk.white(url)} → ${statusColor(
				status.toString()
			)} (${time.toFixed(2)} ms)`
		);
	},
};
