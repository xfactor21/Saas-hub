# planet.X SaaS Portfolio — Product & Marketing Guide

**As of:** 2 December 2026  
**Audience:** marketing agents, content agents, sales/research agents, and anyone preparing campaigns or customer-facing copy.  
**Public directory:** https://saas.planet-x.co/  
**Portfolio:** seven independent SaaS products. Each has its own account, workspace, pricing page and billing.

## 1. Portfolio truth — read before marketing

- The seven branded product domains below are assigned to their Vercel production deployments. A read-only browser check on 2 December confirmed all seven homepages and all seven `/pricing` routes load, and the Hub's seven Explore/Open App/Pricing links use the branded domains.
- The Hub is the public directory only. It is not a unified account, shared checkout, or single billing portal. Never promise cross-app SSO or one subscription for all products.
- Prices below are the owner-approved commercial prices recorded in the product system and the Hub registry. A fresh live audit confirmed all seven public pricing routes are reachable. Client Console, DispatchLoop and Ledgerloop show monthly and annual prices. FormForge, CrateKeys, RelayDesk and StatusPost show their Free plan, monthly paid price and approved 14-day trial (payment method required), but their annual prices are not visible on the public pricing pages yet. Do not claim annual pricing is displayed there until corrected.
- The public Hub source is in [xfactor21/Saas-hub](https://github.com/xfactor21/Saas-hub). PR #4 is merged. The current Hub production deployment is READY from `main` commit `7d2ee24aac0a552cd0ba128dd96e111a2a0ad930`, deployment `dpl_8omsGF3WpAgQphozJoPCJqLj2Bnr`.
- The seven app Vercel projects do not currently expose a connected GitHub repository. Their live production source is available as Vercel deployment snapshots; do not describe the individual app code as synced to GitHub main. Do not put these application sources in this public Hub repository.
- Search Console verification/indexing has not been completed: the connected GSC Wizard subscription is inactive. Do not claim rankings, indexing, AI search inclusion, or sitemap submission as verified.

## 2. At-a-glance directory

| Product | Official domain | Best-fit customer | Free entry | Approved paid price |
|---|---|---|---|---|
| Client Console | https://console.planet-x.co/ | Client-service firms managing proposals, approvals and milestones | None | $19/month or $190/year per workspace |
| DispatchLoop | https://dispatchloop.planet-x.co/ | Small field-service teams and dispatchers | None | $39/month or $390/year per workspace |
| Ledgerloop | https://ledgerloop.planet-x.co/ | Small businesses chasing outstanding invoices | None | $19/month or $190/year per workspace |
| FormForge | https://formforge.planet-x.co/ | Teams building conditional intake and response workflows | 3 forms / 100 accepted responses per month | Pro: $19/month or $190/year |
| CrateKeys | https://cratekeys.planet-x.co/ | Indie software makers issuing and managing licenses | 1 product / 50 licenses | Studio: $24/month or $240/year |
| RelayDesk | https://relaydesk.planet-x.co/ | Small support teams managing ticket-based customer email | 2 agents / 100 tickets per month | Team: $29/month or $290/year |
| StatusPost | https://statuspost.planet-x.co/ | SaaS, API and online-service operators | Hobby: 3 monitors / 25 subscribers | Team: $29/month or $290/year |

**Trial terms:** FormForge Pro, CrateKeys Studio, RelayDesk Team and StatusPost Team have owner-approved 14-day trials that collect a payment method first. The live pricing pages for all four now visibly disclose the trial and payment-method requirement. Their annual prices remain absent from the public pricing pages, although the approved annual amounts are recorded in the portfolio registry and Hub cards. Do not imply that an annual plan is currently selectable on those four pages until the page UI is updated.

## 3. Product briefs and targeted marketing

### Client Console — client projects, proposals and approvals

**Domain:** https://console.planet-x.co/  
**Open workspace:** https://console.planet-x.co/app  
**Pricing:** https://console.planet-x.co/pricing  
**Price:** $19/workspace/month or $190/workspace/year. No permanent Free plan and no approved trial.

**What it does:** A client-delivery workspace that keeps projects, proposals, approvals, change requests, milestones and ongoing care in one shared record.

**Core capabilities**
- Proposal approvals with version fingerprints, so the approved version is identifiable.
- Change requests that show the impact on hours and dates, making scope changes visible.
- Milestone/progress tracking, ranked audit findings, care backlogs and release notes.

**Recommended target users**
- Small web/design/software agencies and independent consultants.
- Managed IT, low-voltage/security, installation and other B2B service providers with recurring client projects.
- Project managers and client-success leads who need a clear approval trail.

**Buying triggers:** approvals buried in email, disputed scope changes, unclear client status, repeated “what did we agree to?” conversations, or work moving from proposal to delivery without a reliable handoff.

**Message angle:** “Keep proposals, approvals and scope changes attached to one clear client project record.”

**Search themes:** client project approval software; proposal approval workflow; client change request tracking; project milestone tracker for agencies.

**Do not position as:** a general CRM, a marketplace, or a payment processor for arbitrary client funds. Client milestone payments are separate from the SaaS subscription and relate to planet.X's own client work.

### DispatchLoop — field-service scheduling and job coordination

**Domain:** https://dispatchloop.planet-x.co/  
**Open workspace:** https://dispatchloop.planet-x.co/app  
**Pricing:** https://dispatchloop.planet-x.co/pricing  
**Price:** $39/workspace/month or $390/workspace/year. No permanent Free plan and no approved trial.

**What it does:** Connects office dispatch and field execution: job scheduling, technician updates, checklists, parts and closeout.

**Core capabilities**
- Scheduling with conflict checks and a 20-minute travel buffer.
- Field updates with server-confirmed receipts.
- Closeout workflows with completed checklists, customer acknowledgement and part-usage tracking.
- Limited customer/job tracking and offline action replay when the device reconnects.

**Recommended target users**
- Small HVAC, electrical, plumbing, alarm/security, low-voltage, property-maintenance and equipment-service companies.
- Dispatchers, service managers and owners coordinating a handful of technicians.
- Teams currently using shared calendars, texts, paper checklists and spreadsheets.

**Buying triggers:** overlapping appointments, technicians arriving without parts, missing job closeout evidence, dispatchers repeatedly calling for updates, or inconsistent field checklists.

**Message angle:** “Give every field job a schedule, an owner, a checklist and a clear closeout.”

**Search themes:** field service dispatch software for small teams; technician scheduling; field job checklist app; service parts tracking.

**Do not claim:** live GPS tracking, route optimization, automatic accounting sync, automatic invitation email, native push, or background job execution while a browser is closed. Status and scheduled time are not live GPS.

### Ledgerloop — invoice follow-up and receivables workflow

**Domain:** https://ledgerloop.planet-x.co/  
**Open workspace:** https://ledgerloop.planet-x.co/app  
**Pricing:** https://ledgerloop.planet-x.co/pricing  
**Price:** $19/workspace/month or $190/workspace/year. No permanent Free plan and no approved trial.

**What it does:** Organizes customer and invoice records, tracks payment status, and supports consistent reminders for outstanding invoices.

**Core capabilities**
- Invoice workflow from Draft through Paid.
- Reminder rules based on days late and tone (friendly, direct or firm).
- Payment status and reports, externally recorded payments, workspace export and an ROI estimator.

**Recommended target users**
- Freelancers, consultants, small agencies and local service businesses that invoice customers.
- Small operations teams or bookkeepers who need a lightweight follow-up queue.
- Owners who want a clearer receivables process without replacing their accounting system.

**Buying triggers:** overdue invoices tracked in spreadsheets, inconsistent reminder timing, uncertainty about who needs a follow-up, or too much manual chasing.

**Message angle:** “Know what is outstanding and keep payment follow-ups consistent — without replacing your accounting system.”

**Search themes:** invoice follow-up software; accounts receivable reminder tracker; overdue invoice workflow; small business payment reminders.

**Do not position as:** a full accounting/bookkeeping suite, tax tool, bank reconciliation platform or payment processor. Do not claim QuickBooks/Xero/bank integrations unless separately verified. An empty reminder queue is not evidence of customer delivery.

### FormForge — conditional forms and response routing

**Domain:** https://formforge.planet-x.co/  
**Open workspace:** https://formforge.planet-x.co/#/app  
**Pricing:** https://formforge.planet-x.co/pricing  
**Price:** Free plan: 3 forms and 100 accepted responses/month. Pro: $19/month or $190/year. Approved Pro trial: 14 days, payment method required; the public pricing page now visibly discloses the trial. The approved $190/year option is not yet displayed on that page.

**What it does:** Builds forms that adapt to answers, validates submissions, collects responses and applies explainable rules to route or tag them.

**Core capabilities**
- Three-pane builder with conditional questions and versioned published forms.
- Rule-based tagging/notifications with a run log showing why rules fired.
- Response table with filters, bulk tags and CSV export; public form and embed workflow.

**Recommended target users**
- Agencies and service businesses building customer intake, quote requests and qualification forms.
- SaaS teams handling onboarding, applications, support triage or product feedback.
- Operations teams that need conditional data capture rather than a static contact form.

**Buying triggers:** forms that ask irrelevant questions, manual triage after submission, untraceable routing decisions, or a need to keep response history and export it.

**Message angle:** “Ask the right next question, then see exactly why each response was routed.”

**Search themes:** conditional form builder; form logic and branching; customer intake form; response routing; explainable form rules.

**Do not claim:** e-signatures, a complete survey-research platform, unlimited submissions, or integrations not confirmed on the current product page. Keep Free limits and Pro trial terms explicit.

### CrateKeys — software license and activation management

**Domain:** https://cratekeys.planet-x.co/  
**Open workspace:** https://cratekeys.planet-x.co/#/app  
**Pricing:** https://cratekeys.planet-x.co/pricing  
**Price:** Free: 1 product and 50 licenses. Studio: $24/month or $240/year. Approved Studio trial: 14 days, payment method required.

**What it does:** Helps small software teams issue product licenses and manage activation seats, expiry, revocation and renewals.

**Core capabilities**
- Issue keys with checksums, configurable seats and expiry.
- Manage machine activation claims and handle revoked/expired keys.
- Audit license issue, activation, revocation and renewal events; developer API integration.

**Recommended target users**
- Indie SaaS founders and small software vendors.
- Windows/macOS desktop app developers, plugin/extension makers and developer-tool publishers.
- Digital-product businesses that sell licensed software rather than one-off files only.

**Buying triggers:** building a license service from scratch, tracking activations in a spreadsheet, needing to revoke a compromised key, or managing seat counts across customer installations.

**Message angle:** “Control license issuance, activation seats, expiry and revocation without building your own licensing backend.”

**Search themes:** software license management; license key management API; activation seat tracking; desktop app licensing; revoke software license.

**Do not claim:** invulnerable DRM, piracy prevention guarantees, a payment processor, or automatic integrations with every store. License management is separate from subscription billing for the CrateKeys workspace.

### RelayDesk — shared customer-support ticketing

**Domain:** https://relaydesk.planet-x.co/  
**Open workspace:** https://relaydesk.planet-x.co/#/app  
**Pricing:** https://relaydesk.planet-x.co/pricing  
**Price:** Free: 2 agents and 100 tickets/month. Team: $29/month or $290/year. Approved Team trial: 14 days, payment method required; the public page now displays Free, $29/month and the trial. The approved $290/year option is not yet displayed on that page.

**What it does:** Turns customer email into a shared support queue with ticket ownership, priority, SLA clocks, private notes and a customer portal.

**Core capabilities**
- Shared ticket queue with status, priority, assignee, tags and internal notes.
- First-response and resolution SLA targets with at-risk/breached visibility.
- Customer portal for customers to track their tickets; macros and reports.
- Production incoming and outgoing email workflow was exercised in the November release acceptance.

**Recommended target users**
- Small B2B SaaS teams, agencies and managed service providers.
- E-commerce and service businesses receiving support by email.
- Founders or support leads who need ownership and response-time discipline without an enterprise service desk.

**Buying triggers:** support requests lost in a shared mailbox, unclear ticket ownership, slow first responses, no customer-visible ticket status, or repeated answers to common questions.

**Message angle:** “Turn support emails into owned tickets with priorities, SLA clocks and a customer portal.”

**Search themes:** shared support inbox; ticketing software for small teams; customer support portal; SLA ticket tracking.

**Important delivery caveat:** shared Resend Free capacity is 100 emails/day and 3,000/month across services. Do not promise instant high-volume sends or a 1,000-subscriber broadcast. Known quota rejections defer safely; an upgrade is an owner decision after the first positive live invoice. The trial is disclosed on the public page; the approved annual price is not yet displayed.

### StatusPost — uptime monitoring and incident communication

**Domain:** https://statuspost.planet-x.co/  
**Open workspace:** https://statuspost.planet-x.co/#/app  
**Pricing:** https://statuspost.planet-x.co/pricing  
**Price:** Hobby: 3 monitors and 25 subscribers. Team: $29/month or $290/year. Approved Team trial: 14 days, payment method required; the public page now displays the trial and $29/month. The approved $290/year option is not yet displayed.

**What it does:** Checks endpoints, records actual availability observations and gives teams a public place to communicate incidents, updates and planned maintenance.

**Core capabilities**
- Endpoint checks and recorded monitoring history (90-day history is described in the live product copy).
- Incident lifecycle from investigation through resolution, with subscriber updates.
- Public status page and scheduled maintenance windows to warn customers and pause alerts.

**Recommended target users**
- Indie SaaS and API providers, small hosting/app teams and online services.
- Web agencies and MSPs responsible for customer-facing websites or endpoints.
- E-commerce or digital-service operators who need a single status destination during incidents.

**Buying triggers:** customers asking “is it down?”, incidents communicated only through email/social posts, no public incident history, or planned maintenance surprises.

**Message angle:** “Give customers one reliable place to see service status, incidents and planned maintenance.”

**Search themes:** status page software; uptime monitoring for SaaS; incident communication; public service status page; endpoint monitor.

**Do not claim:** a 99.99% uptime guarantee, third-party certification, a specific integration, or a measured availability result unless it is supported by actual recorded checks. Do not use fabricated uptime numbers or incident history. Shared Resend Free capacity also applies to subscriber email.

## 4. Recommended audience and campaign priority

These are marketing recommendations based on product capabilities and price—not claims about existing customers or proven conversion data.

1. **CrateKeys — high-intent developer niche.** Start with indie desktop-app, plugin and developer-tool makers already wrestling with license keys or activations. Use technical demos and developer communities; show issue → activate → revoke rather than generic “secure your software” copy.
2. **DispatchLoop — operational pain in local service verticals.** Target small field-service firms (especially security/low-voltage, HVAC, electrical, plumbing and maintenance) with scheduling/checklist/parts examples. Use owner/operator content and relevant trade communities.
3. **FormForge — broad but crowded category; differentiate on conditional workflow.** Target agencies, SaaS onboarding and operations teams that need branching, routing and an audit trail. Avoid competing as “just another form builder.”
4. **RelayDesk + StatusPost — sell as complementary, not bundled.** Target small SaaS/API teams: RelayDesk handles customer requests; StatusPost communicates incidents and maintenance. Add the approved annual price to both public pricing pages and confirm mail capacity before campaigns.
5. **Ledgerloop — narrow AR workflow.** Target owner-operated service businesses with recurring invoices and overdue follow-ups. Lead with visibility and consistent reminders, not accounting replacement.
6. **Client Console — project delivery and client trust.** Target boutique agencies and B2B service providers with multi-step approvals, scope changes and milestone work. Demonstrate the approval/change-request trail.

## 5. Cross-sell paths

- **Field-service firm:** DispatchLoop for job coordination + Client Console for client proposals/approvals + Ledgerloop for receivables follow-up.
- **Agency:** FormForge for intake/qualification + Client Console for project delivery + Ledgerloop for invoice follow-up.
- **Small SaaS company:** RelayDesk for support tickets + StatusPost for uptime/incident communication + CrateKeys if it distributes a licensed desktop app, plugin or developer product.

Do not call these bundles, shared subscriptions or unified accounts. Each product has its own workspace and billing.

## 6. Marketing agent operating playbook

1. Start with the customer role, current workaround and trigger event. Do not pitch all seven apps to one person.
2. Link directly to the relevant branded homepage, then its pricing page. Use the Hub when the person is still choosing a product.
3. Use real current product screenshots or a live guided walkthrough. Never invent customers, reviews, usage numbers, uptime, revenue, savings, certifications or integrations.
4. Keep the price and limits visible in every comparison. Distinguish Free plans from paid trials and state when a payment method is required.
5. Use product-specific keywords from each brief. Write pages around one workflow and one audience, not generic “business software.”
6. No paid ads, paid directories, purchased lists, mass outreach or new recurring services without owner approval.
7. Track recommended funnel events once analytics is verified: Hub product-card click, Explore click, Open App click, pricing-page view, signup, trial start, first key action (proposal approved / job closed / invoice reminder sent / form published / license activated / ticket resolved / monitor created), checkout started, subscription activated and cancellation. **Analytics instrumentation was not verified in this audit; these are recommendations, not currently confirmed events.**

## 7. Release and marketing readiness gaps

- **Hub:** production deployment `dpl_8omsGF3WpAgQphozJoPCJqLj2Bnr` is READY from GitHub `main` commit `7d2ee24`. Live metadata verification confirms canonical, Open Graph and Twitter URLs point to `https://saas.planet-x.co/`; all seven cards link to branded homepage, app and pricing destinations; all seven homepages and pricing routes are reachable; `robots.txt` and `sitemap.xml` load.
- **FormForge, CrateKeys, RelayDesk and StatusPost:** live homepage canonical and Open Graph URLs still point to their `*.vercel.app` aliases. FormForge/CrateKeys have a portable postbuild patch in `ops/seo/`; it is not installed in production. RelayDesk/StatusPost need equivalent source-level fixes.
- **Pricing disclosure:** all four pages show Free, monthly paid pricing and the approved 14-day payment-method-required trial, but the approved annual prices are not displayed. Console, DispatchLoop and Ledgerloop show both billing intervals.
- **GitHub parity:** only the public directory source is in `xfactor21/Saas-hub`. The seven app Vercel projects have no GitHub remote configured in their Vercel project records. Keep app code out of this public repository; private source repositories must be created/connected before describing the portfolio as GitHub-synced.
- **Google Search Console:** GSC Wizard remains subscription-gated. Public sitemaps load, but Search Console submission, Google-selected canonical and indexing coverage are not verified.
- **GitHub parity:** only the public directory source is in `xfactor21/Saas-hub`. The seven app Vercel projects have no GitHub remote configured in their Vercel project records. Keep app code out of this public repository; create/connect private app source repositories before describing the whole portfolio as GitHub-synced.
- **Google Search Console:** GSC Wizard is subscription-gated. Sitemaps are publicly reachable, but Search Console submission, Google-selected canonical and indexing coverage are not verified.

## 8. Source-of-truth references

- Public directory and product links: https://saas.planet-x.co/
- Directory source and typed product registry: https://github.com/xfactor21/Saas-hub
- Approved plan/pricing decisions and product build records: the seven individual product pages in the planet.X Notion Products system.
- Current production deployments/domains: Vercel team `xfactor21s-projects`.
- Never use the company website repository `xfactor21/Planetx` for this SaaS Hub or these SaaS applications.
