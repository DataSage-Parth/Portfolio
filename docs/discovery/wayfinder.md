# The Workbench — Wayfinder discovery
Source: [repo](https://github.com/DataSage-Parth/Wayfinder) at `4190dfa4`, [backend models](https://github.com/DataSage-Parth/Wayfinder/blob/main/backend/models.py), [entry point](https://github.com/DataSage-Parth/Wayfinder/blob/main/backend/app.py), [frontend routes](https://github.com/DataSage-Parth/Wayfinder/blob/main/frontend/src/router/index.js).

## Purpose and real stack
Three-role trekking application for admin, staff and trekkers. Python Flask / Flask-SQLAlchemy / JWT, SQLite, Redis caching, Celery/Beat jobs and Vue 3 + Vue Router frontend; Vite build with Bootstrap and charts. Full implementation requires backend services, not suitable for publishing unchanged to GitHub Pages.

## Architecture / entry points / routes
`backend/app.py` creates Flask app, configures JWT and CORS, registers `auth`, `admin`, `staff`, `trekker`, `admin_jobs`, `analytics` and public blueprints, initializes database/admin and refreshes cache. `frontend/src/main.js` and `frontend/src/router/index.js` initialize the Vue SPA; `frontend/src/api.js` is its API adapter. Trekkers list/filter treks and POST to booking route; staff manage assigned treks; admin controls users/treks and jobs. `backend/tasks.py`, `celery_app.py`, `reports.py`, `notifier.py` implement background work. **Models:** User, Trek, Booking, StaffProfile, BlacklistedAccount, Notification, ExportJob, ReminderLog, MonthlyReport, JobRun. The `Booking` model's default status is `Booked`; don't invent a pending-approval flow unless an inspected version really contains it.

## Could core run in browser?
No faithful Flask/Redis/Celery/SQLite execution in this static site. A strictly labeled **Simulated demo** can model role constraints, trek lists, a booking transition, capacity changes and reset using local copies of real field shapes, with no authentication claim. No emails/jobs should be represented as actually dispatched.

## Notable engineering decisions
1. Flask blueprints separate role APIs and functionality.
2. JWT authentication plus role-specific checks in backend.
3. Redis shared data cache with refresh hooks; route reads must avoid leaking private per-user state.
4. Separate Celery worker/Beat for reminders, exports and reports.
5. Persistent reminder/job/export tables make async processing observable and help with duplicate suppression.

## Bugs, refactors, tests
Inspected recent history mostly documents initial application and screenshots/README changes. [FILL: reproducible bug, commit diff and regression test]. No `tests/` or test workflow identified in current tree; manual demonstrations are not automated tests. [FILL: backend API integration test results].

## Unsafe to expose
`backend/app.py` contains **development default signing keys and initial administrator credentials**; never include their values in portfolio examples or client bundles. `CORS(app)` broadly enables CORS; safe deployment needs explicit origin review. Exclude personal user emails, phone numbers, booking history and authentic session tokens from demo fixtures. Avoid a real-endpoint proxy.

## Open [FILL] items
- [FILL: reproducible booking and reminder bug evidence]
- [FILL: verified user/booking counts and async job timings]
- [FILL: author-confirmed trade-off rationale]
- [FILL: integration and concurrency tests]
