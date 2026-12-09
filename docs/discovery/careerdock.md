# CareerDock discovery
Snapshot: DataSage-Parth/Carrer-Dock main, 163f5562. Sources: README, requirements.txt, app.py, models.py, routes/student_routes.py, company_routes.py, admin_routes.py, api_routes.py.
## Purpose
Campus recruitment portal for students, companies and administrators.
## Stack
Flask 3.1.1, Flask-SQLAlchemy 3.1.1, Flask-Login 0.6.3, SQLAlchemy 2.0.41, Werkzeug 3.1.3, Jinja2 3.1.6; SQLite and Bootstrap documented.
## Architecture
app.py registers auth/admin/student/company/API blueprints and Flask-Login user loader; db/database.py handles initialization. Server-rendered templates per role. Models User, Company, Student, Drive, Application, Placement. Student routes list drives, apply, view applications/profile/placements; company routes create/edit/close drives, update application status and mark selected; admin approves companies/drives and manages accounts. API blueprint declares GET drives, students, drive applications and student profile.
## Browser feasibility
Requires Flask sessions and relational database; simulate with local fixtures. Drive fields id, company_id, title, description, eligibility, deadline, status; Application fields id, student_id, drive_id, applied_on, status. Placement includes package and status.
## Observed engineering choices
- Separate role blueprints and role checks.
- Jinja server rendering rather than SPA.
- Company/Student profiles separated from User; Drive/Application/Placement separate lifecycle entities.
- Admin approval and application status workflow.
[FILL: author decision rationale].
## Failure evidence
Recent history documents README typo/clone fix and dashboard upgrades, not a verified application bug. [FILL: real bug, reproduction and fix].
## Tests
No dedicated test setup found in tree; not run.
## Exposure risks
README includes demo credentials; app has secret-key configuration. Do not copy credentials or student profiles/resume links/CGPA. Several state-changing routes declare default GET (apply, close/delete drive, update status); review CSRF/method safety and API authorization before public deployment. [FILL: real applications/placements].