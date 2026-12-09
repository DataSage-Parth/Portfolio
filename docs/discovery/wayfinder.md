# Wayfinder discovery
Snapshot: DataSage-Parth/Wayfinder main, 4190dfa4. Sources: README, backend/app.py, models.py, utils.py, cache.py, celery_app.py, tasks.py, routes/trekker_routes.py, frontend/src/api.js and manifests.
## Purpose
Trek management for admins, trek staff and trekkers.
## Stack
Flask 3.0.3, Flask-SQLAlchemy 3.1.1, JWT Extended 4.7.1, Flask-Cors, SQLAlchemy 2.0, Werkzeug, dotenv, Celery 5.4, Redis 6.x client, packaging. Vue 3.4, Vue Router 4.3, Bootstrap 5.3, Chart.js 4.4, Vite 5.4.
## Architecture
Vue API wrapper -> Flask app factory and role blueprints -> SQLAlchemy SQLite instance/trek.db. JWT role decorator checks identity. Models include User, Trek, Booking, StaffProfile, BlacklistedAccount; tasks also import Notification, ExportJob, ReminderLog, MonthlyReport, JobRun. GET /api/trekker/treks filters difficulty/location/duration; POST /api/trekker/treks/<id>/book handles reservations. Redis cache wraps shared data; per-user booking flags applied separately. Celery Redis broker and Beat schedule daily reminders and monthly reports; tasks write CSV/HTML, invoke email/webhook notifier and record jobs.
## Browser feasibility
Real app requires Flask, database, Redis and worker; use explicitly simulated fixtures. Trek fields include id, trek_name, location, difficulty, duration, available_slots, status, start_date/end_date. Booking has user_id, trek_id, booking_status, booking_date.
## Observed engineering choices
- Versioned cache keys and short outage backoff/fallback.
- Shared cached trek rows separated from per-user booking flags.
- ReminderLog used to avoid repeat reminders.
- Asynchronous CSV export and monthly report generation with persistent job records.
- Password hashing and role-specific access checks.
[FILL: author decision rationale].
## Failure evidence
Recent history only initial app and README/screenshots changes; no verified app bug fix. [FILL: real bug, reproduction and fix].
## Tests
No dedicated tests/CI found in tree; not run.
## Exposure risks
app.py contains development signing-secret and admin credential defaults; do not reproduce values or deploy unchanged. User email/phone and historical booking data must not be fixtures. [FILL: real bookings/users, cache and job measurements].