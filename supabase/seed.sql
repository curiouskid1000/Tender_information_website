-- Seed initial SaaS workspace projects & activity logs (idempotent when empty)
INSERT INTO public.projects (name, description, status, plan_tier, mrr_cents, owner_name)
SELECT * FROM (
  VALUES
    ('Billing Engine v2', 'Automated usage metering and Stripe invoice webhooks', 'active', 'enterprise', 240000, 'Elena Rostova'),
    ('Customer Portal UI', 'Self-serve workspace seats, SSO, and audit exports', 'active', 'pro', 99000, 'Marcus Chen'),
    ('Realtime Telemetry Pipeline', 'Clickstream ingestion workers and edge metrics', 'paused', 'pro', 49000, 'Priya Nair'),
    ('SOC2 Compliance Pack', 'Automated evidence collection and access reviews', 'completed', 'enterprise', 180000, 'David Kim'),
    ('Onboarding Checklist Flow', 'Interactive product tour and sample dataset loader', 'active', 'starter', 29000, 'Sofia Alvarez')
) AS v(name, description, status, plan_tier, mrr_cents, owner_name)
WHERE NOT EXISTS (SELECT 1 FROM public.projects);

INSERT INTO public.activity_logs (project_id, action, details, actor)
SELECT p.id, 'project.created', 'Initialized "' || p.name || '" on ' || p.plan_tier || ' tier', p.owner_name
FROM public.projects p
WHERE NOT EXISTS (SELECT 1 FROM public.activity_logs);
