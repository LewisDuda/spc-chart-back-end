import sqlite3 from 'sqlite3';
import path from 'path';
import { env } from '@config/env.config';
import { initializeSchema } from './schema';

const dbPath = path.resolve(__dirname, `${env.database_url}`);

sqlite3.verbose();

export const db = new sqlite3.Database(dbPath, (err) => {
	if (err) {
		console.error('❌ Failed to connect to database:', err.message);
	} else {
		initializeSchema();
		console.log('✅ Connected to SQLite database');
	}
});
