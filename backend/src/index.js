import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import healthRouter from './routes/health.js';
import projectsRouter from './routes/projects.js';
import activitiesRouter from './routes/activities.js';

const app = express();
const PORT = Number.parseInt(process.env.PORT || '4000', 10);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

app.use(helmet());
app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((origin) => origin.trim()),
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    name: 'PulseGrid API',
    version: '1.0.0',
    endpoints: ['/api/health', '/api/projects', '/api/projects/summary', '/api/activities'],
  });
});

app.use('/api/health', healthRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/activities', activitiesRouter);

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`PulseGrid backend listening on http://localhost:${PORT}`);
});
