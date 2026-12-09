import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const limit = Math.min(Number.parseInt(req.query.limit || '15', 10) || 15, 50);
    const result = await query(
      `SELECT id, project_id, action, details, actor, created_at
       FROM public.activity_logs
       ORDER BY created_at DESC
       LIMIT $1`,
      [limit]
    );
    res.json({ activities: result.rows });
  } catch (err) {
    next(err);
  }
});

export default router;
