# Atlas Screening Website

## Technical Documentation

| | |
|---|---|
| **Website** | https://atlasscreening.com |
| **Screening application** | https://app.atlasscreening.com |
| **Document type** | Technical and operational overview |
| **Version** | 1.0 |
| **Date** | October 15, 2026 |
| **Classification** | Client confidential |

---

## Contents

1. Overview
2. Technology Stack
3. Sitemap
4. Architecture
5. Database
6. Search Engine Optimization
7. Compliance
8. Security
9. Configuration
10. Local Development
11. Hosting and Deployment
12. Operations and Maintenance
13. Runbook

---

## 1. Overview

The Atlas Screening website is the public face of Atlas Screening, a Consumer Reporting Agency providing employment, tenant and personal background screening services. The website is built to present services clearly, publish the compliance and consumer-rights information a Consumer Reporting Agency is required to make available, and guide visitors into the Atlas Screening application to place orders.

### 1.1 Purpose

| Function | Description |
|---|---|
| Marketing | Presents services, industry solutions, pricing and the screening workflow |
| Conversion | Every "Start screening" action links directly into the order flow of the Atlas Screening application, with the selected service preselected |
| Compliance publishing | Hosts FCRA compliance, consumer dispute, client certification, privacy, terms and refund policies |
| Engagement | Captures enquiries, newsletter subscriptions, and support and dispute requests |
| Content management | A private administration panel manages blog content, enquiries, subscribers and tickets |

### 1.2 Scope

The website is a separate system from the Atlas Screening application. Orders, payments and consumer reports are handled entirely inside the application. The website does not store consumer report data. The only personal information it receives is what a visitor submits through its contact, newsletter and support forms.

---

## 2. Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | 16 |
| User interface | React | 19 |
| Language | TypeScript (strict mode) | 5 |
| Styling | Tailwind CSS | 4 |
| Animation | GSAP and CSS motion | 3 |
| Database | Supabase (PostgreSQL) | Managed |
| Authentication | Supabase Auth | Managed |
| Transactional email | Resend | Managed |
| Typography | Geist, Geist Mono, Bricolage Grotesque (self-hosted at build) | |
| Code quality | ESLint, TypeScript compiler | 9, 5 |
| Hosting | Vercel (global edge network) | Managed |

### 2.1 Supported Browsers

| Browser | Minimum version |
|---|---|
| Google Chrome | 111 |
| Microsoft Edge | 111 |
| Mozilla Firefox | 111 |
| Apple Safari | 16.4 |

The site is fully responsive across mobile, tablet and desktop.

---

## 3. Sitemap

### 3.1 Site Structure

**Core, service and industry pages**

```
atlasscreening.com
│
├── Home                              /
│
├── Services                          /services
│   ├── Criminal Background Checks    /services/criminal-background-checks
│   ├── County Court Searches         /services/county-court-searches
│   ├── Identity Verification         /services/ssn-trace
│   ├── Employment Verification       /services/employment-verification
│   ├── Tenant Screening              /services/tenant-screening
│   ├── Credit Background Checks      /services/credit-report
│   ├── Continuous Risk Monitoring    /services/continuous-checks
│   ├── Driving Record (MVR) Checks   /services/mvr
│   ├── Sex Offender Registry         /services/sex-offender-registry
│   └── International Checks          /services/international-check
│
├── Industries
│   ├── Staffing Agencies             /industries/staffing-agencies
│   ├── Healthcare                    /industries/healthcare
│   ├── Transportation & Logistics    /industries/transportation-logistics
│   ├── Financial Services            /industries/financial-services
│   ├── Retail & Hospitality          /industries/retail-hospitality
│   ├── Education                     /industries/education
│   ├── Nonprofit & Volunteer         /industries/nonprofit-volunteer
│   ├── Real Estate                   /industries/real-estate
│   ├── Professional Services         /industries/professional-services
│   ├── Startups                      /industries/startups
│   └── Enterprise                    /industries/enterprise
```

**Solutions, resources, company and legal pages**

```
atlasscreening.com
│
├── Solutions
│   ├── For Landlords                 /tenant
│   └── For Individuals               /personal
│
├── Pricing                           /pricing
├── How It Works                      /how-it-works
│
├── Resources
│   ├── Blog                          /blog
│   │   └── Articles                  /blog/{article}
│   ├── Cost Calculator               /resources/cost-calculator
│   └── Package Recommender           /resources/package-recommender
│
├── Company
│   ├── About                         /about
│   ├── Careers                       /careers
│   ├── FAQ                           /faq
│   └── Contact                       /contact
│
└── Legal & Compliance
    ├── FCRA Compliance               /compliance
    ├── Client Certification          /client-certification
    ├── Dispute Resolution            /dispute-resolution
    ├── Cancellation & Refund Policy  /cancellation-refund-policy
    ├── Privacy Policy                /privacy
    └── Terms of Service              /terms
```

### 3.2 Page Inventory

| Section | Pages | Search priority |
|---|---|---|
| Home | 1 | Highest |
| Services | 11 | High |
| Industries | 11 | Medium |
| Solutions | 2 | High |
| Pricing and How It Works | 2 | High |
| Resources | Blog, articles and 2 tools | Medium |
| Company | 4 | Medium |
| Legal and Compliance | 6 | Standard |

### 3.3 Private Area

The administration panel at `/admin` is restricted to authorized staff. It is excluded from search engines and is not listed in the public sitemap.

| Page | Function |
|---|---|
| Dashboard | Activity summary and quick actions |
| Blog Posts | Create, edit, publish and unpublish articles |
| Leads | Review and manage contact enquiries |
| Subscribers | Manage newsletter subscribers |
| Tickets | Manage support and dispute tickets |

---

## 4. Architecture

### 4.1 System Diagram

```
                 ┌────────────────────────────────────┐
   Visitor ────▶ │   Vercel Global Edge Network        │
   (HTTPS)       │   TLS, CDN caching, routing         │
                 └─────────────────┬──────────────────┘
                                   │
                 ┌─────────────────▼──────────────────┐
                 │   Next.js Application               │
                 │                                     │
                 │   Static pages (pre-rendered)       │
                 │   Blog (incremental regeneration)   │
                 │   Server actions (forms)            │
                 │   Admin panel (authenticated)       │
                 └───────┬─────────────────┬──────────┘
                         │                 │
           ┌─────────────▼─────┐   ┌───────▼──────────┐
           │  Supabase          │   │  Resend          │
           │  PostgreSQL        │   │  Email alerts    │
           │  Authentication    │   │                  │
           └───────────────────┘   └──────────────────┘

   "Start screening" ────▶ app.atlasscreening.com/order/new
```

### 4.2 Rendering Strategy

| Area | Strategy | Benefit |
|---|---|---|
| Marketing, service, industry and legal pages | Pre-rendered at build time | Fastest load times, served from the edge |
| Blog | Incremental Static Regeneration, refreshed every 60 seconds and on publish | Fresh content with static-page speed |
| Forms | Server actions | Data is validated and written on the server only |
| Admin panel | Rendered per request | Always shows live data |

### 4.3 Design Principles

- **Static first.** Most pages are pre-built and delivered from the edge, giving fast and reliable performance.
- **Resilient by design.** Public pages continue to serve even if a backing service is temporarily unavailable.
- **Server-side data access.** All database writes occur on the server, protected by database-level access policies.
- **Separation of systems.** The website and the screening application are independent, so marketing changes never affect order processing.

### 4.4 Application Integration

Calls to action link into the Atlas Screening application order flow at `/order/new`. Each link carries the chosen service and screening purpose, so the order form opens with the correct package preselected. Visitors who are not signed in are taken to sign in or register and then returned to their order.

---

## 5. Database

The website uses a managed PostgreSQL database provided by Supabase. Row Level Security is enabled on every table.

### 5.1 Tables

**Posts** stores blog articles.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| slug | Text, unique | Article URL |
| title, excerpt, category, author, read_time | Text | Article details |
| image, image_alt | Text | Cover image and accessible description |
| body | Text array | Article paragraphs |
| published | Boolean | Visibility on the public site |
| published_at, created_at, updated_at | Timestamp | Publication and audit dates |

**Contact Submissions** stores enquiries from the contact form.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name, email, company | Text | Contact details |
| message | Text | Enquiry |
| status | Text | New, Read or Archived |
| created_at | Timestamp | Received date |

**Newsletter Signups** stores subscriber emails.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| email | Text, unique | Subscriber email |
| source | Text | Signup location |
| created_at | Timestamp | Signup date |

**Support Tickets** stores support and dispute requests.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| ticket_number | Text, unique | Reference such as ATL-20261015-7Q4K |
| category | Text | Support or Dispute |
| name, email | Text | Requester details |
| reference | Text | Order or report reference |
| message | Text | Request details |
| status | Text | New, In Review, Resolved or Archived |
| created_at | Timestamp | Received date |

### 5.2 Access Policies

| Table | Public visitors | Authorized administrators |
|---|---|---|
| Posts | Read published articles only | Full management |
| Contact Submissions | Submit only | Full management |
| Newsletter Signups | Submit only | Full management |
| Support Tickets | Submit only | Full management |

Public visitors can never read enquiries, subscribers or tickets.

### 5.3 Schema Management

Schema changes are delivered as numbered, version-controlled migration scripts and applied in order. Indexes support fast sorting by date and status.

---

## 6. Search Engine Optimization

### 6.1 Technical SEO

| Element | Implementation |
|---|---|
| XML sitemap | Generated automatically at `/sitemap.xml`, including every published article |
| Robots file | `/robots.txt` allows all public pages and excludes the admin area |
| Canonical URLs | Defined on every page to prevent duplicate content |
| Page titles and descriptions | Unique per page, written within search-result length limits |
| Heading structure | Exactly one H1 per page with a logical heading hierarchy |
| Redirects | Permanent (308) redirects preserve rankings for renamed pages |
| Web app manifest | Brand name, colors and icons for mobile devices |

### 6.2 Structured Data

| Schema type | Used on |
|---|---|
| Organization | All pages |
| WebSite | All pages |
| Service | Each service page |
| FAQPage | FAQ |
| BlogPosting | Each blog article |

### 6.3 Social Sharing

Open Graph and Twitter Card metadata are defined site-wide, with a branded 1200 × 630 sharing image so links display correctly on LinkedIn, X, Facebook and messaging apps.

### 6.4 Performance and Search

Pre-rendering, edge delivery, modern image formats (AVIF and WebP) and self-hosted fonts support strong Core Web Vitals, which are a Google ranking signal.

| Metric | Target |
|---|---|
| Largest Contentful Paint | 2.5 seconds or less |
| Interaction to Next Paint | 200 milliseconds or less |
| Cumulative Layout Shift | 0.1 or less |

### 6.5 Content

The blog and eleven industry pages target the searches employers, landlords and individuals make when researching background screening. New articles appear in the sitemap automatically when published.

---

## 7. Compliance

### 7.1 Regulatory Position

Atlas Screening is a Consumer Reporting Agency. Its services are delivered in accordance with the Fair Credit Reporting Act (FCRA), 15 U.S.C. § 1681 et seq., and applicable state laws. The FCRA does not issue certifications; compliance is demonstrated through operating procedures and the information made available to clients and consumers. The website supports that compliance in the following ways.

### 7.2 Compliance Content on the Website

| Requirement | How the website supports it |
|---|---|
| Consumer rights | The FCRA Compliance page explains consumer rights under the FCRA |
| Dispute and reinvestigation | The Dispute Resolution page explains the process and provides an online dispute portal that issues a ticket number to every request |
| Permissible purpose and consent | Service and ordering content describes lawful permissible purpose, standalone disclosure and written authorization |
| Client obligations | The Client Certification page sets out the obligations clients accept before ordering |
| Adverse action | Content describes the two-step process: pre-adverse action notice with a copy of the report and the Summary of Consumer Rights, a waiting period, then the final adverse action notice |
| Decision responsibility | Atlas provides consumer reports; clients make hiring and leasing decisions |
| State law | Content acknowledges state variation, including restrictions on credit checks for employment and fair-chance hiring rules |
| Privacy | The Privacy Policy describes how personal information is collected and used |
| Compliance contact | compliance@atlasscreening.com is published on consumer-facing pages |

### 7.3 Content Standards

All marketing copy, page metadata and structured data are reviewed against a written compliance standard before publication. The standard ensures that:

- Claims about speed and accuracy are accurate and measured.
- Database results are distinguished from fully verified reports.
- Atlas is described as a provider of reports, not a decision-maker.
- Credentials and statistics are only published when verified.
- Technology is described as assisting trained staff, who make adjudication determinations.

### 7.4 Dispute Handling

Every dispute submitted through the portal is stored, assigned a ticket number and sent to the operations team by email. Disputes are completed within the reinvestigation period required by the FCRA, generally 30 days.

---

## 8. Security

### 8.1 Transport and Hosting

- All traffic is served over HTTPS with TLS certificates managed and renewed automatically.
- The site is delivered through Vercel's global edge network, with built-in DDoS mitigation.
- Hosting infrastructure is maintained and patched by the platform provider.

### 8.2 Data Protection

- Row Level Security is enforced on every database table.
- Public visitors can only submit forms and read published articles.
- All database writes are performed server-side.
- Data is encrypted in transit and at rest by the database provider.
- Consumer report data is never stored on the website.

### 8.3 Access Control

- The admin panel requires email and password authentication.
- Sessions are verified on the server for every admin request.
- Admin accounts are created individually by the account owner; there is no public registration.
- The admin area is excluded from search engines and blocked in the robots file.

### 8.4 Secrets Management

- API keys and credentials are stored as encrypted environment variables in the hosting platform.
- Secrets are never committed to source control.
- Only public, read-safe values are exposed to the browser.

### 8.5 Input Handling

- Every form submission is validated on the server.
- Email content generated from submissions is escaped before sending.
- Error messages shown to visitors do not reveal internal system details.

---

## 9. Configuration

### 9.1 Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | Yes | Database project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Yes | Public database key, protected by access policies |
| NEXT_PUBLIC_APP_URL | Yes | Screening application URL (https://app.atlasscreening.com) |
| RESEND_API_KEY | Yes | Email service key for ticket alerts |
| TICKET_ALERT_TO | Yes | Recipients for ticket alerts, comma separated |
| EMAIL_FROM | Yes | Sender address for outgoing email |
| TICKET_ALERT_FROM | Optional | Separate sender address for ticket alerts |

Variables beginning with `NEXT_PUBLIC_` are applied at build time. Changing them requires a new deployment.

### 9.2 Where Configuration Lives

| Environment | Location |
|---|---|
| Local development | `.env.local` file on the developer's machine (excluded from source control) |
| Preview and Production | Vercel project settings, Environment Variables |

A template file, `.env.local.example`, lists every variable without values.

### 9.3 Platform Configuration

| Setting | Value |
|---|---|
| Vercel root directory | `Atlas-landingpage` |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Install command | `npm ci` |
| Node.js version | 20 LTS or later |
| Production domain | atlasscreening.com |

---

## 10. Local Development

### 10.1 Prerequisites

- Node.js 20 LTS or later
- npm
- Git
- Access to the Supabase project (for database features)

### 10.2 Setup

```bash
git clone <repository-url>
cd Atlas-landingpage
npm ci
cp .env.local.example .env.local
# Fill in the values in .env.local
npm run dev
```

The site is then available at http://localhost:3000.

### 10.3 Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Check code quality |
| `npx tsc --noEmit` | Check types |

### 10.4 Database Setup

1. Create a Supabase project.
2. Run the migration scripts in the `supabase/migrations` folder in numeric order using the Supabase SQL editor.
3. Add the project URL and public key to `.env.local`.
4. Create an admin user under Authentication, Users, with "Auto Confirm User" selected.
5. Keep public sign-ups disabled under Authentication, Providers, Email.

---

## 11. Hosting and Deployment

### 11.1 Hosting

| Component | Provider |
|---|---|
| Website and server functions | Vercel |
| Database and authentication | Supabase |
| Email delivery | Resend |
| Domain | atlasscreening.com |

### 11.2 Environments

| Environment | Source | Purpose |
|---|---|---|
| Local | Developer machine | Development and testing |
| Preview | Any branch or pull request | Review before release, each with its own URL |
| Production | `main` branch | Live website |

### 11.3 Deployment Process

1. Changes are developed on a feature branch.
2. Type checks, linting and a production build are run and must pass.
3. A pull request creates a Preview deployment for review.
4. The Preview is checked: key pages, forms and admin login.
5. Any required database migration is applied to production.
6. The pull request is merged into `main`, and Vercel deploys to production automatically.
7. The live site is spot-checked.

### 11.4 Rollback

Every deployment is kept by Vercel. A previous version can be restored instantly from the Vercel dashboard by selecting the deployment and choosing **Promote to Production**.

---

## 12. Operations and Maintenance

### 12.1 Routine Tasks

| Task | Frequency | Owner |
|---|---|---|
| Review new leads and tickets | Daily | Operations |
| Route dispute tickets to compliance | Same business day | Operations |
| Publish blog content | As planned | Marketing |
| Review search performance in Google Search Console | Monthly | Marketing |
| Review site performance metrics | Monthly | Development |
| Update dependencies and apply security patches | Monthly | Development |
| Review admin user accounts | Quarterly | Account owner |
| Review legal and compliance pages | Annually, and when law changes | Compliance |
| Verify database backups | Quarterly | Development |

### 12.2 Managing Content

Blog articles are created and edited in the admin panel under Blog Posts. Saved changes appear on the live site within 60 seconds. Articles can be saved as drafts and published when ready.

### 12.3 Managing Tickets

| Status | Meaning |
|---|---|
| New | Received, not yet reviewed |
| In Review | Being handled |
| Resolved | Completed and the requester informed |
| Archived | Closed and retained for records |

Requesters can be replied to directly from the ticket view by email.

### 12.4 Change Records

Every release is recorded in a dated change log listing user-visible changes, affected files, setup steps and verification results.

---

## 13. Runbook

### 13.1 Website Unavailable

1. Check the Vercel dashboard for the latest deployment status.
2. Check the Vercel status page for platform incidents.
3. If the latest deployment caused the issue, promote the previous deployment to production.
4. Confirm the site loads and record the incident.

### 13.2 Forms Not Submitting

1. Check the Supabase dashboard for project status.
2. Confirm the Supabase environment variables are set in Vercel.
3. Check Vercel function logs for errors.
4. Correct the configuration and redeploy.

### 13.3 Ticket Alert Emails Not Received

1. Open the admin panel. Tickets are always stored, so none are lost.
2. Check the Resend dashboard for delivery logs.
3. Confirm `RESEND_API_KEY` and `TICKET_ALERT_TO` in Vercel.
4. Confirm the sending domain is verified in Resend.

### 13.4 Blog Changes Not Showing

1. Wait 60 seconds for the page to refresh.
2. Confirm the article is marked Published.
3. Save the article again to trigger an immediate refresh.

### 13.5 Admin Login Issues

1. Reset the user's password in Supabase, Authentication, Users.
2. Confirm the account is confirmed and active.
3. Clear browser cookies for the site and sign in again.

### 13.6 Unusual Form Traffic

1. Review and bulk-delete unwanted entries in the admin panel.
2. Enable rate limiting or Attack Mode in the Vercel Firewall.
3. Monitor until traffic returns to normal.

### 13.7 Credential Rotation

1. Generate new keys in Supabase and Resend.
2. Update the environment variables in Vercel.
3. Redeploy the site.
4. Revoke the old keys.

### 13.8 Dispute Received

1. Move the ticket to In Review.
2. Forward it to the compliance team the same business day.
3. Track it against the FCRA reinvestigation period.
4. Mark it Resolved once the consumer has been notified of the outcome.

### 13.9 Contacts

| Purpose | Contact |
|---|---|
| Compliance and disputes | compliance@atlasscreening.com |
| Website and technical support | Development team |

---

*Atlas Screening. Confidential. Prepared for client use.*
