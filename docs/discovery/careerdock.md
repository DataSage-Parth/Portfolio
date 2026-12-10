# The Workbench — CareerDock discovery
Source: [repo](https://github.com/DataSage-Parth/Carrer-Dock) at inspected main tree; [models](https://github.com/DataSage-Parth/Carrer-Dock/blob/main/models.py), [routes](https://github.com/DataSage-Parth/Carrer-Dock/tree/main/routes), [README](https://github.com/DataSage-Parth/Carrer-Dock/blob/main/README.md).

## Purpose / stack
Flask-based campus recruitment portal with separate student, company and administrator workflows. Flask 3.1, Flask-SQLAlchemy/SQLAlchemy, Flask-Login, Werkzeug password hashing, Jinja2 templates, Bootstrap and SQLite.

## Architecture / entry points / data models / routes
`app.py` wires `auth_routes`, `admin_routes`, `student_routes`, `company_routes`, `api_routes`; `db/database.py` manages persistence; templates render dashboards server-side. `models.py` defines `User` (role + active), `Student`, `Company`, `Drive`, `Application`, `Placement` with SQLAlchemy relationships. A unique `(student_id, drive_id)` constraint protects against duplicate applications. Auth covers login and registration; student can browse, apply and view status; company creates/manages drives, handles applicants and placements; admin approves companies/drives and manages participants. API blueprint advertises GET drives, students, drive applications and student profiles; examine authorization before exposing.

## Browser feasibility
Real application depends on Flask sessions, SQLite and server-managed role authorization. A **Simulated demo** can show locally scoped application workflow and duplicate prevention with invented demo records clearly marked as fixtures; don't falsely claim real accounts or active database connection.

## Observed engineering choices
1. Server-rendered Jinja2 rather than an SPA.
2. Role-specific Flask blueprints and access checks.
3. Separate User/Profile models and three recruitment workflow entities.
4. Database uniqueness constraint for one application per student per drive.
5. Administrative approval/status transitions before recruitment action.

## Failures / tests
Historical README mentions dashboard changes; not evidence of incident resolution. [FILL: demonstrated bug, code-fix commit and test]. No dedicated `tests/` or GitHub test workflow found in repository tree; tests not run.

## Unsafe to expose
README includes development/demo credentials; **do not replicate them**. User records can include emails, resume links and academic records. Some mutating routes are GET (such as apply/close/delete/status updates): CSRF and HTTP method design need review. README documents public-facing GET student endpoints; verify route permission and PII handling. Client demo data must be entirely synthetic.

## Open [FILL] items
- [FILL: real application, drive, placement numbers]
- [FILL: reproduced bug and fix evidence]
- [FILL: authorization and CSRF test results]
- [FILL: verified academic grade source if displayed]
- [FILL: owner-confirmed architecture decisions]
