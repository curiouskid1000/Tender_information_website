import { Router } from 'express';
import { pool, query } from '../db.js';

const router = Router();

const VALID_STATUSES = new Set(['active', 'paused', 'completed']);
const VALID_TIERS = new Set(['starter', 'pro', 'enterprise']);

router.get('/', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const conditions = [];
    const params = [];

    if (status && status !== 'all') {
      if (!VALID_STATUSES.has(status)) {
        return res.status(400).json({ error: 'Invalid status filter.' });
      }
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }

    if (search && typeof search === 'string' && search.trim()) {
      params.push(`%${search.trim()}%`);
      conditions.push(`(name ILIKE $${params.length} OR description ILIKE $${params.length} OR owner_name ILIKE $${params.length})`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await query(
      `SELECT id, name, description, status, plan_tier, mrr_cents, owner_name, created_at, updated_at
       FROM public.projects
       ${whereClause}
       ORDER BY created_at DESC`,
      params
    );

    res.json({ projects: result.rows });
  } catch (err) {
    next(err);
  }
});

router.get('/summary', async (_req, res, next) => {
  try {
    const result = await query(`
      SELECT
        COUNT(*)::int AS total_projects,
        COUNT(*) FILTER (WHERE status = 'active')::int AS active_projects,
        COUNT(*) FILTER (WHERE status = 'completed')::int AS completed_projects,
        COALESCE(SUM(mrr_cents) FILTER (WHERE status = 'active'), 0)::int AS active_mrr_cents,
        COALESCE(SUM(mrr_cents), 0)::int AS total_mrr_cents
      FROM public.projects
    `);

    res.json({ summary: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { name, description = '', status = 'active', plan_tier = 'pro', mrr_cents = 0, owner_name = 'Workspace Owner' } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Project name is required.' });
    }
    if (!VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Status must be active, paused, or completed.' });
    }
    if (!VALID_TIERS.has(plan_tier)) {
      return res.status(400).json({ error: 'Plan tier must be starter, pro, or enterprise.' });
    }

    const parsedMrr = Number.parseInt(mrr_cents, 10);
    if (Number.isNaN(parsedMrr) || parsedMrr < 0) {
      return res.status(400).json({ error: 'mrr_cents must be a non-negative integer.' });
    }

    await client.query('BEGIN');

    const insertResult = await client.query(
      `INSERT INTO public.projects (name, description, status, plan_tier, mrr_cents, owner_name)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, description, status, plan_tier, mrr_cents, owner_name, created_at, updated_at`,
      [name.trim(), String(description).trim(), status, plan_tier, parsedMrr, String(owner_name).trim() || 'Workspace Owner']
    );

    const project = insertResult.rows[0];

    await client.query(
      `INSERT INTO public.activity_logs (project_id, action, details, actor)
       VALUES ($1, $2, $3, $4)`,
      [project.id, 'project.created', `Created "${project.name}" (${project.plan_tier})`, project.owner_name]
    );

    await client.query('COMMIT');
    res.status(201).json({ project });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
});

router.patch('/:id', async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { name, description, status, plan_tier, mrr_cents, owner_name } = req.body;

    const updates = [];
    const params = [];

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Project name cannot be empty.' });
      }
      params.push(name.trim());
      updates.push(`name = $${params.length}`);
    }
    if (description !== undefined) {
      params.push(String(description).trim());
      updates.push(`description = $${params.length}`);
    }
    if (status !== undefined) {
      if (!VALID_STATUSES.has(status)) {
        return res.status(400).json({ error: 'Status must be active, paused, or completed.' });
      }
      params.push(status);
      updates.push(`status = $${params.length}`);
    }
    if (plan_tier !== undefined) {
      if (!VALID_TIERS.has(plan_tier)) {
        return res.status(400).json({ error: 'Plan tier must be starter, pro, or enterprise.' });
      }
      params.push(plan_tier);
      updates.push(`plan_tier = $${params.length}`);
    }
    if (mrr_cents !== undefined) {
      const parsedMrr = Number.parseInt(mrr_cents, 10);
      if (Number.isNaN(parsedMrr) || parsedMrr < 0) {
        return res.status(400).json({ error: 'mrr_cents must be a non-negative integer.' });
      }
      params.push(parsedMrr);
      updates.push(`mrr_cents = $${params.length}`);
    }
    if (owner_name !== undefined) {
      params.push(String(owner_name).trim() || 'Workspace Owner');
      updates.push(`owner_name = $${params.length}`);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields provided to update.' });
    }

    params.push(id);
    await client.query('BEGIN');

    const result = await client.query(
      `UPDATE public.projects
       SET ${updates.join(', ')}
       WHERE id = $${params.length}
       RETURNING id, name, description, status, plan_tier, mrr_cents, owner_name, created_at, updated_at`,
      params
    );

    if (result.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Project not found.' });
    }

    const project = result.rows[0];
    await client.query(
      `INSERT INTO public.activity_logs (project_id, action, details, actor)
       VALUES ($1, $2, $3, $4)`,
      [project.id, 'project.updated', `Updated "${project.name}" -> status: ${project.status}`, project.owner_name]
    );

    await client.query('COMMIT');
    res.json({ project });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
});

router.delete('/:id', async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    await client.query('BEGIN');

    const existing = await client.query(
      'SELECT id, name, owner_name FROM public.projects WHERE id = $1',
      [id]
    );

    if (existing.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Project not found.' });
    }

    const target = existing.rows[0];
    await client.query(
      `INSERT INTO public.activity_logs (project_id, action, details, actor)
       VALUES (NULL, $1, $2, $3)`,
      ['project.deleted', `Deleted "${target.name}"`, target.owner_name]
    );

    await client.query('DELETE FROM public.projects WHERE id = $1', [id]);
    await client.query('COMMIT');

    res.json({ deleted: true, id });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
});

export default router;
