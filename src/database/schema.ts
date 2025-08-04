import { db } from './sqlite';

export function initializeSchema() {
	db.serialize(() => {
		db.run(`
      CREATE TABLE IF NOT EXISTS ChartSConfig (
        id TEXT PRIMARY KEY,
        toolName TEXT NOT NULL,
        chartName TEXT NOT NULL,
        yAxialTitle TEXT NOT NULL,
        maxSpec REAL NOT NULL,
        minSpec REAL NOT NULL,
        target REAL NOT NULL,
        max REAL NOT NULL,
        min REAL NOT NULL,
        ticksSteps INTEGER NOT NULL,
        isShowLegend INTEGER NOT NULL,  -- BOOLEAN as INTEGER 0/1
        chartTitleSize INTEGER NOT NULL,
        yTitleSize INTEGER NOT NULL,
        xLabelSize INTEGER NOT NULL,
        xSubLabelSize INTEGER NOT NULL,
        yLabelSize INTEGER NOT NULL,
        chartTitleWeight INTEGER NOT NULL,
        yTitleWeight INTEGER NOT NULL,
        xLabelWeight INTEGER NOT NULL,
        xSubLabelWeight INTEGER NOT NULL,
        yLabelWeight INTEGER NOT NULL,
        lineWidth REAL NOT NULL,
        pointRadius REAL NOT NULL,
        lineRadian REAL NOT NULL,
        xSubLabelAngle REAL NOT NULL,
        isShowXSubLabel INTEGER NOT NULL, -- BOOLEAN as INTEGER 0/1
        breakLine INTEGER NOT NULL,
        createTime DATETIME,
        updateTime DATETIME
      )
    `);

		console.log('📦 All tables initialized');
	});
}
