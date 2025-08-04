import { Request, Response, NextFunction } from 'express';
import * as chartsConfigModel from '@models/chartsConfig.models';
import { ChartsConfig } from '@interfaces/chartsConfig';

function buildQueryFromParams(params: Record<string, any>) {
	const conditions: string[] = [];
	const values: (string | number)[] = [];

	for (const [key, value] of Object.entries(params)) {
		if (value) {
			conditions.push(`${key} = ?`);
			values.push(String(value));
		}
	}

	return {
		sql: `SELECT * FROM chartsConfig WHERE ${conditions.join(' AND ')}`,
		values,
	};
}

export const getAllChartsConfig = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const charts = await chartsConfigModel.getAllChartsConfig();
		res.json(charts);
	} catch (err) {
		next(err);
	}
};

export const getChartConfigByQuery = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { toolName, chartName } = req.query;

		if (!toolName && !chartName) {
			return res.status(400).json({ error: '至少需要一個查詢條件' });
		}

		const { sql, values } = buildQueryFromParams({ toolName, chartName });
		const chart = await chartsConfigModel.getChartConfigByQuery(sql, values);

		if (!chart) {
			return res.status(404).json({ message: 'Chart config 不存在' });
		}

		res.json(chart);
	} catch (err) {
		next(err);
	}
};

export const getAllTools = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const toolNames = await chartsConfigModel.getAllTools();

		if (!toolNames?.length) {
			return res.status(404).json({ message: '沒有找到任何 toolName' });
		}

		res.json(toolNames);
	} catch (err) {
		next(err);
	}
};

export const getAllChartsByTool = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { toolName } = req.params;
		const charts = await chartsConfigModel.getAllChartsByTool(toolName);

		if (!charts?.length) {
			return res.status(404).json({ message: `沒有找到與 ${toolName} 相關的 chartName` });
		}

		res.json(charts);
	} catch (err) {
		next(err);
	}
};

export const insertChartConfig = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const config = req.body as ChartsConfig;
		await chartsConfigModel.insertChartConfig(config);
		res.status(201).json({ message: 'Chart config created' });
	} catch (err: any) {
		const message = err instanceof Error ? err.message : '未知錯誤';
		res.status(400).json({ message: '建立 chart config 失敗', error: message });
	}
};

export const deleteChartConfig = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { id } = req.params;
		await chartsConfigModel.deleteChartConfig(id);
		res.json({ message: 'Chart config deleted' });
	} catch (err) {
		next(err);
	}
};

export const updateChartConfig = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const { id } = req.params;
		const updates = req.body;

		const disallowedFields = ['createTime', 'updateTime'];
		const invalidFields = disallowedFields.filter((field) => field in updates);

		if (invalidFields.length > 0) {
			return res.status(400).json({ error: `不允許更新這些欄位: ${invalidFields.join(', ')}` });
		}

		const updatedConfig = await chartsConfigModel.updateChartConfig(id, updates);

		if (!updatedConfig) {
			return res.status(404).json({ message: '找不到指定的 chart config' });
		}

		res.json({ message: 'Chart config 更新成功', updatedConfig });
	} catch (err) {
		next(err);
	}
};
