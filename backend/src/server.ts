import 'dotenv/config';
import { app } from './app';
import { connectDatabase } from './infrastructure/database/connection';
async function start(): Promise<void> { await connectDatabase(); app.listen(Number(process.env.PORT ?? 4000)); }
void start().catch(error => { console.error(error); process.exitCode = 1; });
