import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const result = await query('SELECT NOW() AS server_time, current_database() AS database_name');
    res.json({
      ok: true,
      service: 'pulsegrid-api',
      database: {
        connected: true,
        name: result.rows[0].database_name,
        serverTime: result.rows[0].server_time,
      },
    });
  } catch (err) {
    res.status(503).json({
      ok: false,
      service: 'pulsegrid-api',
      database: {
        connected: false,
        error: err.message,
      },
    });
  }
});

export default router;
