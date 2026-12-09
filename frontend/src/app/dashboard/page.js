'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Database,
  DollarSign,
  FolderKanban,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { api } from '@/lib/api';

const STATUS_STYLES = {
  active: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  paused: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  completed: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
};

const TIER_STYLES = {
  starter: 'bg-slate-800 text-slate-300 border-slate-700',
  pro: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  enterprise: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
};

function formatCurrency(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format((cents || 0) / 100);
}

function formatTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function DashboardPage() {
  const [health, setHealth] = useState(null);
  const [summary, setSummary] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activities, setActivities] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showCreate, setShowCreate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    description: '',
    plan_tier: 'pro',
    mrr_dollars: '490',
    owner_name: '',
    status: 'active',
  });

  const loadDashboard = useCallback(async () => {
    setError('');
    try {
      const [healthRes, summaryRes, projectsRes, activitiesRes] = await Promise.all([
        api.getHealth().catch((err) => ({ ok: false, error: err.message })),
        api.getSummary(),
        api.getProjects({ status: statusFilter, search }),
        api.getActivities(10),
      ]);

      setHealth(healthRes);
      setSummary(summaryRes.summary);
      setProjects(projectsRes.projects || []);
      setActivities(activitiesRes.activities || []);
    } catch (err) {
      setError(
        err.message ||
          'Unable to reach the Node.js backend API. Make sure Docker Postgres and the backend server are running.'
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const mrrCents = Math.max(0, Math.round(Number(form.mrr_dollars || 0) * 100));
      await api.createProject({
        name: form.name.trim(),
        description: form.description.trim(),
        plan_tier: form.plan_tier,
        mrr_cents: mrrCents,
        owner_name: form.owner_name.trim() || 'Workspace Owner',
        status: form.status,
      });
      setForm({
        name: '',
        description: '',
        plan_tier: 'pro',
        mrr_dollars: '490',
        owner_name: '',
        status: 'active',
      });
      setShowCreate(false);
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(id, nextStatus) {
    setError('');
    try {
      await api.updateProject(id, { status: nextStatus });
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await api.deleteProject(id);
      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Workspace Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage SaaS initiatives backed by Express API + Docker Postgres + Supabase migrations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium ${
                health?.ok
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {health?.ok
                ? `Postgres (${health.database?.name || 'app_db'}) Online`
                : 'Backend / DB Offline'}
            </div>

            <button
              type="button"
              onClick={loadDashboard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 transition-all"
            >
              <Plus className="h-4 w-4" />
              New Project
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
            <div>
              <p className="font-semibold">Connection or API Error</p>
              <p className="mt-0.5 text-rose-300/90">{error}</p>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Active MRR</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">
              {formatCurrency(summary?.active_mrr_cents)}
            </p>
            <p className="mt-1 text-xs text-slate-400">From active workspace plans</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Total Portfolio</span>
              <DollarSign className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">
              {formatCurrency(summary?.total_mrr_cents)}
            </p>
            <p className="mt-1 text-xs text-slate-400">Across all tracked projects</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Active Projects</span>
              <FolderKanban className="h-4 w-4 text-indigo-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">{summary?.active_projects ?? 0}</p>
            <p className="mt-1 text-xs text-slate-400">
              {summary?.total_projects ?? 0} total initiatives
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Completed</span>
              <CheckCircle2 className="h-4 w-4 text-violet-400" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">
              {summary?.completed_projects ?? 0}
            </p>
            <p className="mt-1 text-xs text-slate-400">Delivered milestones</p>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Projects Table */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1.5 rounded-xl bg-slate-950 p-1 border border-slate-800">
                {['all', 'active', 'paused', 'completed'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                      statusFilter === tab
                        ? 'bg-indigo-500 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search projects or owners..."
                  className="w-full sm:w-64 rounded-xl border border-slate-800 bg-slate-950 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Project</th>
                    <th className="px-4 py-3.5 font-semibold">Tier</th>
                    <th className="px-4 py-3.5 font-semibold">MRR</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-slate-400">
                        Loading workspace data...
                      </td>
                    </tr>
                  ) : projects.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-slate-400">
                        No projects match the current filter. Create one to get started!
                      </td>
                    </tr>
                  ) : (
                    projects.map((project) => (
                      <tr key={project.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">{project.name}</p>
                          <p className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                            {project.description || 'No description'} ·{' '}
                            <span className="text-slate-300">{project.owner_name}</span>
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${
                              TIER_STYLES[project.plan_tier] || TIER_STYLES.starter
                            }`}
                          >
                            {project.plan_tier}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-mono text-slate-200">
                          {formatCurrency(project.mrr_cents)}
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={project.status}
                            onChange={(e) => handleStatusChange(project.id, e.target.value)}
                            aria-label={`Status for ${project.name}`}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold capitalize focus:outline-none ${
                              STATUS_STYLES[project.status] || STATUS_STYLES.active
                            } bg-slate-950`}
                          >
                            <option value="active">active</option>
                            <option value="paused">paused</option>
                            <option value="completed">completed</option>
                          </select>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDelete(project.id)}
                            title="Delete project"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-500/15 hover:text-rose-400 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-indigo-400" />
                <h2 className="text-sm font-semibold text-white">Audit &amp; Activity Feed</h2>
              </div>
              <span className="text-xs text-slate-500">PostgreSQL</span>
            </div>

            <div className="mt-4 space-y-4">
              {activities.length === 0 ? (
                <p className="text-sm text-slate-400 py-6 text-center">No activity logged yet.</p>
              ) : (
                activities.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-indigo-400">
                        {item.action}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {formatTime(item.created_at)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-200">{item.details}</p>
                    <p className="mt-1 text-[11px] text-slate-500">by {item.actor}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Create Project Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white">Create SaaS Project</h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Project Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Usage Metering API"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Short summary of this initiative..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Plan Tier
                  </label>
                  <select
                    value={form.plan_tier}
                    onChange={(e) => setForm({ ...form, plan_tier: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="starter">Starter</option>
                    <option value="pro">Pro</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Monthly Revenue (USD)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.mrr_dollars}
                    onChange={(e) => setForm({ ...form, mrr_dollars: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={form.owner_name}
                    onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                    placeholder="e.g., Alex Rivera"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-indigo-500 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-400 disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
