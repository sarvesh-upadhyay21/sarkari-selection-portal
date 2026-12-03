# sarkari-selection-typing

## Vacancy update schedule

Vercel runs `/api/sync-sarkari` once per day at 00:00 UTC (about 5:30 AM India time). Cron jobs run on production deployments only.

Set these production environment variables in Vercel before deploying:

- `MONGODB_URI`: a persistent MongoDB connection string for vacancy snapshots.
- `CRON_SECRET`: a private random value; Vercel sends it as a bearer token when it calls the scheduled endpoint.

The sync endpoint is protected by `CRON_SECRET` in production. Without a persistent database, the sync fails and the existing live snapshot is preserved instead of reporting a temporary in-memory update as saved.
