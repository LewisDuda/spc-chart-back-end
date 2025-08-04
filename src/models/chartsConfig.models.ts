import { dbAll, dbGet, dbRun } from '@database/utils'; // 引入通用方法
import { ChartsConfig } from '@interfaces/chartsConfig';
import { v4 as uuidv4 } from 'uuid';

export const getAllChartsConfig = (): Promise<ChartsConfig[]> => {
	const sql = 'SELECT * FROM chartSConfig';
	return dbAll<ChartsConfig>(sql);
};

export const getChartConfigByQuery = (sql: string, queryParams: (string | number)[]): Promise<ChartsConfig | null> => {
	return dbGet<ChartsConfig>(sql, queryParams);
};

export const getAllTools = (): Promise<string[]> => {
	const sql = 'SELECT DISTINCT toolName FROM chartsConfig';
	return dbAll<{ toolName: string }>(sql).then((rows) => rows.map((row) => row.toolName));
};

export const getAllChartsByTool = (toolName: string): Promise<string[]> => {
	const sql = 'SELECT chartName FROM chartsConfig WHERE toolName = ?';
	return dbAll<{ chartName: string }>(sql, [toolName]).then((rows) => rows.map((row) => row.chartName));
};

export const insertChartConfig = (config: Omit<ChartsConfig, 'id' | 'createTime'>): Promise<void> => {
	const id = uuidv4();
	const createTime = new Date().toISOString().slice(0, 19).replace('T', ' ');
	const { toolName, chartName } = config;
	const uniqueKey = `${toolName}_${chartName}`;

	const checkSql = 'SELECT COUNT(*) AS count FROM chartsConfig WHERE toolName = ? AND chartName = ?';
	return dbGet<{ count: number }>(checkSql, [toolName, chartName]).then((row) => {
		if (!row || row.count === undefined || row.count > 0) {
			return Promise.reject(new Error(`${uniqueKey} is exist.`));
		}

		const fullConfig = { id, createTime, ...config };
		const keys = Object.keys(fullConfig) as (keyof ChartsConfig)[];
		const placeholders = keys.map(() => '?').join(', ');
		const values = keys.map((key) => fullConfig[key]);

		const insertSql = `INSERT INTO chartSConfig (${keys.join(', ')}) VALUES (${placeholders})`;
		return dbRun(insertSql, values);
	});
};

export const deleteChartConfig = (id: string): Promise<void> => {
	const sql = 'DELETE FROM chartSConfig WHERE id = ?';
	return dbRun(sql, [id]);
};

export const updateChartConfig = (id: string, updates: Partial<ChartsConfig>): Promise<ChartsConfig | null> => {
	const keys = Object.keys(updates) as (keyof ChartsConfig)[];
	const values = keys.map((key) => updates[key]);
	const updateTime = new Date();

	const setClause = keys.map((key) => `${key} = ?`).join(', ');
	const sql = `UPDATE chartsConfig SET ${setClause}, updateTime = ? WHERE id = ?`;
	const finalValues = [...values, updateTime, id];

	return dbRun(sql, finalValues).then(() => {
		return { id, ...updates, updateTime } as ChartsConfig;
	});
};
