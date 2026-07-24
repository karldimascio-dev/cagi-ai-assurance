# CAGI AI Assurance Platform
## Solution Architecture and Product Blueprint

**Document status:** Initial architecture baseline  
**Version:** 0.1  
**Target release:** Public Beta  
**Primary deployment model:** Web-first SaaS  
**Repository:** `cagi-ai-assurance`

---

## 1. Purpose

CAGI AI Assurance is a browser-based platform for assessing, evidencing and reporting organisational AI governance readiness.

The initial public beta will focus on structured AI governance assessments and reporting. The platform architecture must support later expansion into:

- ISO/IEC 42001 readiness assessments
- AI governance reviews
- Gap analysis and implementation tracking
- Evidence management
- Board and executive reporting
- NIST AI RMF assessments
- EU AI Act readiness
- CAGI proprietary governance frameworks
- Consultant and customer workspaces
- Multi-organisation SaaS delivery

The platform is an advisory and assurance-enablement product. It will not issue accredited certification or represent itself as a certification body.

---

## 2. Architecture Principles

The platform will be designed around the following principles:

1. **Web-first delivery**  
   Users access the platform through a browser. No desktop installer is required.

2. **Modular product architecture**  
   Assessment frameworks, reporting, evidence and AI analysis are separate modules that can evolve independently.

3. **Human accountability**  
   AI-generated findings are advisory. Users must be able to review, amend, approve and reject recommendations.

4. **Evidence-led assurance**  
   Scores and findings should be traceable to assessment answers, uploaded evidence and reviewer decisions.

5. **Secure by design**  
   Authentication, tenant isolation, encryption, audit logging and data minimisation must be built into the production architecture.

6. **Public-beta simplicity**  
   The beta should avoid unnecessary infrastructure. Features should be implemented progressively without blocking early testing.

7. **Cloud portability**  
   Development can use Vercel and managed services. The architecture should remain portable to Microsoft Azure if required.

---

## 3. Target User Groups

### Public Beta

- CAGI internal reviewers
- Selected consultants
- Early-access organisations
- Steering Committee reviewers
- Product testers

### Production

- Organisation administrators
- Assessors and consultants
- Executive sponsors
- Control owners
- Evidence contributors
- Board and risk committee readers
- CAGI platform administrators

---

## 4. Product Modules

### 4.1 Dashboard

The dashboard provides:

- Assessment status
- Overall maturity score
- Open findings
- Evidence completion
- Priority actions
- Recent activity
- Quick access to active assessments

### 4.2 Assessment Workspace

The assessment workspace supports:

- Framework selection
- Organisation profile
- Guided assessment questions
- Maturity scoring
- Notes and rationale
- Save and resume
- Section completion tracking
- Reviewer sign-off

### 4.3 Findings and Recommendations

Each finding should contain:

- Related framework control or requirement
- Finding title
- Description
- Risk level
- Current-state evidence
- Recommended action
- Responsible owner
- Target date
- Status
- Reviewer decision

### 4.4 Evidence Management

The evidence module will support:

- File uploads
- Evidence descriptions
- Evidence categories
- Links to assessment controls
- Versioning
- Reviewer notes
- Acceptance or rejection
- Expiry and review dates

### 4.5 Reporting

Initial reports:

- Executive summary
- Readiness assessment
- Gap analysis
- Priority action plan
- Findings register
- Evidence register

Later reports:

- Board report
- Risk committee report
- Implementation progress report
- Multi-framework compliance map
- Consultant-branded client report

### 4.6 AI Assistance

AI functionality may support:

- Draft findings
- Suggested recommendations
- Evidence summarisation
- Gap identification
- Report drafting
- Policy and control suggestions
- Cross-framework mapping

AI output must never be treated as final without human review.

### 4.7 Administration

Production administration will include:

- Organisations
- Users
- Roles
- Frameworks
- Assessment templates
- Subscription plans
- Audit logs
- Data retention settings
- Platform configuration

---

## 5. Navigation Model

Recommended primary navigation:

1. Dashboard
2. Assessments
3. Findings
4. Evidence
5. Reports
6. Frameworks
7. Organisation
8. Settings

Public-beta navigation may initially expose only:

1. Dashboard
2. New Assessment
3. Current Assessment
4. Findings
5. Export Report
6. Feedback

---

## 6. Application Architecture

### 6.1 Front End

**Technology**

- Next.js
- React
- TypeScript
- Tailwind CSS
- Server and client components where appropriate

**Responsibilities**

- User interface
- Navigation
- Assessment forms
- State presentation
- Validation
- Accessibility
- Responsive behaviour
- Report preview

### 6.2 Application Layer

Implemented through Next.js server actions and API routes.

Responsibilities:

- Business rules
- Assessment scoring
- Framework logic
- AI request orchestration
- Report generation
- Permission checks
- Validation
- Audit-event creation

### 6.3 Data Layer

Recommended production stack:

- PostgreSQL
- Prisma ORM
- Object storage for uploaded evidence

Development options:

- Local PostgreSQL
- Supabase
- Neon
- Vercel Postgres-compatible service

Future Azure option:

- Azure Database for PostgreSQL
- Azure Blob Storage
- Azure Key Vault
- Azure OpenAI or OpenAI API

### 6.4 Hosting

**Development and public beta**

- GitHub for source control
- Vercel for application hosting
- Managed PostgreSQL
- Managed object storage

**Potential production target**

- Vercel or Microsoft Azure
- Custom domain
- Managed database
- Centralised logging
- Backup and recovery
- Production monitoring

---

## 7. Core Data Model

### Organisation

- `id`
- `name`
- `industry`
- `country`
- `size`
- `primaryContact`
- `createdAt`
- `updatedAt`

### User

- `id`
- `organisationId`
- `name`
- `email`
- `role`
- `status`
- `createdAt`

### Framework

- `id`
- `name`
- `version`
- `description`
- `status`

### FrameworkSection

- `id`
- `frameworkId`
- `title`
- `description`
- `order`

### Assessment

- `id`
- `organisationId`
- `frameworkId`
- `title`
- `status`
- `overallScore`
- `createdBy`
- `startedAt`
- `completedAt`

### AssessmentResponse

- `id`
- `assessmentId`
- `frameworkQuestionId`
- `response`
- `score`
- `rationale`
- `reviewStatus`

### Finding

- `id`
- `assessmentId`
- `frameworkReference`
- `title`
- `description`
- `severity`
- `recommendation`
- `owner`
- `targetDate`
- `status`

### Evidence

- `id`
- `organisationId`
- `assessmentId`
- `findingId`
- `filename`
- `storageLocation`
- `description`
- `reviewStatus`
- `uploadedBy`
- `uploadedAt`

### Report

- `id`
- `assessmentId`
- `reportType`
- `status`
- `generatedAt`
- `generatedBy`
- `storageLocation`

### AuditEvent

- `id`
- `organisationId`
- `userId`
- `action`
- `entityType`
- `entityId`
- `timestamp`
- `metadata`

---

## 8. Assessment and Scoring Model

The platform should separate:

- Question response
- Evidence quality
- Control maturity
- Finding severity
- Overall readiness

Recommended maturity scale:

| Score | Maturity Level | Interpretation |
|---|---|---|
| 0 | Not Established | No defined control or evidence |
| 1 | Initial | Informal or inconsistent activity |
| 2 | Developing | Partially defined and implemented |
| 3 | Defined | Documented and generally implemented |
| 4 | Managed | Measured, reviewed and consistently applied |
| 5 | Optimised | Continuously improved and integrated |

Scores should be transparent. The user must be able to see how the overall result was calculated.

---

## 9. AI Architecture

### 9.1 AI Workflow

1. User submits assessment context.
2. Platform validates the input.
3. Relevant framework content is selected.
4. Structured prompt is created.
5. AI generates draft output.
6. Output is validated against a defined schema.
7. Draft is presented to the reviewer.
8. Reviewer accepts, edits or rejects it.
9. Final action is recorded in the audit log.

### 9.2 AI Guardrails

- No autonomous approval
- No automatic certification claims
- Clear AI-generated content labels
- Human review required
- Structured outputs
- Prompt and response logging where legally appropriate
- Sensitive-data warnings
- Configurable data-retention controls
- No training on customer data without explicit consent
- Model and prompt version tracking

### 9.3 Beta Behaviour

The public beta may initially operate in demonstration mode without an AI API key.

Where live AI is enabled:

- API keys must remain server-side
- No key may be exposed in browser code
- User-facing disclaimers must be visible
- Testers must be instructed not to submit confidential or personal data

---

## 10. Security Architecture

### Public Beta

- No confidential-data submission
- Public-beta disclaimer
- Server-side secrets only
- HTTPS through Vercel
- Input validation
- Dependency monitoring
- Basic rate limiting before wider public release

### Production

- Authentication
- Multi-factor authentication option
- Role-based access control
- Tenant isolation
- Encryption in transit and at rest
- Audit logging
- Secure evidence storage
- Malware scanning for uploads
- Data-retention policies
- Backup and recovery
- Privacy impact assessment
- Secure development lifecycle
- Vulnerability management
- Incident response process

Production access should not be implemented as a shared access code.

---

## 11. Role Model

Recommended roles:

### Platform Administrator

Full platform-level access.

### Organisation Administrator

Manages organisation users, assessments and reports.

### Lead Assessor

Creates and reviews assessments and findings.

### Contributor

Provides answers and evidence.

### Executive Reviewer

Views summaries, findings and reports.

### Read-Only User

Can view authorised content but cannot modify it.

---

## 12. Environments

The platform should eventually use three environments:

### Development

- Local machine
- Development database
- Test data
- Feature experimentation

### Staging

- Vercel preview or dedicated staging deployment
- Production-like configuration
- User acceptance testing

### Production

- Live customer environment
- Controlled releases
- Monitoring
- Backups
- Restricted administration

During the first beta, development and staging may be combined temporarily, but production customer data must remain separate.

---

## 13. Git and Release Workflow

Recommended branches:

- `main`: stable deployable version
- `develop`: active integration branch
- `feature/*`: individual features when the project grows

Initial workflow:

1. Build on `develop`
2. Test locally
3. Commit changes
4. Push to GitHub
5. Deploy preview to Vercel
6. Review
7. Merge to `main`
8. Deploy public beta

Commit examples:

- `feat: add dashboard shell`
- `feat: add assessment workspace`
- `fix: correct maturity score calculation`
- `docs: add solution architecture`
- `chore: update dependencies`

---

## 14. Initial Repository Structure

```text
cagi-ai-assurance/
├── public/
│   └── cagi-logo.png
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── assessments/
│   │   ├── findings/
│   │   ├── evidence/
│   │   └── reports/
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── assessments/
│   │   └── ui/
│   ├── lib/
│   │   ├── scoring/
│   │   ├── frameworks/
│   │   ├── ai/
│   │   └── validation/
│   ├── types/
│   └── data/
├── prisma/
│   └── schema.prisma
├── ARCHITECTURE.md
├── README.md
├── package.json
├── next.config.ts
└── tsconfig.json
```

Database and Prisma files should be added only when the first persistent-data feature is introduced.

---

## 15. Delivery Roadmap

### Milestone 1: Application Shell

- CAGI branding
- Dashboard
- Sidebar
- Header
- Public Beta banner
- Responsive layout
- Static demonstration content

### Milestone 2: Assessment Engine

- Assessment creation
- Framework sections
- Question flow
- Progress tracking
- Maturity scoring
- Local or temporary state

### Milestone 3: Findings and Reports

- Findings generation
- Recommendations
- Executive summary
- PDF export
- Beta feedback workflow

### Milestone 4: Persistence and Accounts

- Database
- Authentication
- Organisations
- User roles
- Assessment history
- Evidence uploads

### Milestone 5: AI Assistance

- Server-side AI integration
- Structured findings
- Evidence analysis
- Report drafting
- Guardrails and review workflow

### Milestone 6: Commercial SaaS

- Multi-tenancy
- Subscription model
- Consultant workspace
- Customer portal
- Production security
- Operational monitoring

---

## 16. Public Beta Scope

The first externally testable release should include:

- Direct dashboard access
- Public Beta label
- Clear disclaimer
- Sample or user-created assessment
- Structured assessment questions
- Transparent maturity scoring
- Draft findings and recommendations
- Report export
- Feedback mechanism
- No requirement for testers to install software
- No submission of confidential or personal data

The beta should not claim:

- Accredited certification
- Guaranteed regulatory compliance
- Legal advice
- Fully automated assurance
- Formal ISO conformity certification

---

## 17. Architectural Decisions

The following decisions are approved for the initial build:

| Decision | Approved Direction |
|---|---|
| Delivery model | Browser-first SaaS |
| Front end | Next.js, React, TypeScript, Tailwind |
| Source control | GitHub |
| Development branch | `develop` |
| Beta hosting | Vercel |
| Initial access | Public beta without shared access code |
| Branding | Official supplied CAGI logo |
| AI role | Advisory, human-reviewed |
| Certification status | Readiness and assurance support only |
| Database timing | Introduce after the initial static assessment workflow |
| Production direction | Multi-tenant enterprise SaaS |

---

## 18. Immediate Next Step

Build Milestone 1 on the `develop` branch:

1. Create the core application shell.
2. Apply CAGI branding.
3. Add the official logo.
4. Build dashboard navigation.
5. Add Public Beta messaging.
6. Test locally.
7. Commit as:

```text
feat: add CAGI AI Assurance dashboard shell
```

8. Push the `develop` branch to GitHub.
