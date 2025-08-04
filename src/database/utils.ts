import { db } from './sqlite';

export const dbAll = <T>(sql: string, params: any[] = []): Promise<T[]> => {
	return new Promise((resolve, reject) => {
		db.all(sql, params, (err, rows) => {
			if (err) {
				reject(err);
			} else {
				resolve(rows as T[]);
			}
		});
	});
};

export const dbGet = <T>(sql: string, params: any[] = []): Promise<T | null> => {
	return new Promise((resolve, reject) => {
		db.get(sql, params, (err, row) => {
			if (err) {
				reject(err);
			} else {
				resolve(row ? (row as T) : null);
			}
		});
	});
};

export const dbRun = (sql: string, params: any[] = []): Promise<void> => {
	return new Promise((resolve, reject) => {
		db.run(sql, params, function (err) {
			if (err) {
				reject(err);
			} else {
				resolve();
			}
		});
	});
};
