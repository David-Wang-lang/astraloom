# AstraLoom Solutions
## Website implementation specification · v1.0

### 1. Purpose and scope
Build a separate, premium B2B website that converts companies into qualified project inquiries. Position AstraLoom as a multidisciplinary delivery partner, not a freelancer marketplace. Primary audiences: CTOs, product leaders, agency owners, marketing directors, architecture and engineering firms. Main conversion: Start a Project. Secondary conversions: explore work, meet experts, request consultation. Recommended domain: solutions.astraloom.pro; preserve astraloom.pro. Domain and stack are proposals pending repository inspection. English first; architecture should support localization later.

### 2. Information architecture
- Home `/`: value proposition, services, selected work, experts, process, engagement and CTA.
- Services `/services`: three division cards, service links, cross-discipline CTA.
- Service detail `/services/[slug]`: web-mobile, cloud-devops, artificial-intelligence, 3d-modeling, motion-design, cgi-advertising, animation, civil-engineering. Each has unique metadata, hero, capabilities, deliverables, process, related work and experts, FAQ and inquiry CTA.
- Work `/work`: category and service filters, project cards, clear empty state. `/work/[slug]`: approved case study, media, challenge, approach, deliverables, results, team, related projects.
- Experts `/experts`: division and expertise filters. `/experts/[slug]`: approved photo, name, role, bio, skills, qualifications, selected work, inquiry CTA. Distinguish employees and partners.
- Industries `/industries`: technology, fintech, retail, advertising, media, architecture, construction, manufacturing; map needs to actual capabilities.
- About `/about`: company mission, delivery approach, values, verified credentials and leadership.
- Engagement `/engagement-models`: fixed scope, dedicated expert, dedicated team, white-label, ongoing support.
- Contact `/contact`: project inquiry, confirmed contact information, privacy notice. `/privacy`: approved policy, not invented legal claims.
- Optional later: insights, individual industry pages, localized content. Custom 404 and error states required.

### 3. Homepage layout (desktop / mobile)
1. Header: 76px desktop, 64px mobile; approved logo or text wordmark left, Services mega menu, Work, Experts, Industries, About, Start a Project right. Sticky, keyboard operable, mobile drawer with focus management and escape close.
2. Hero: dark midnight background, max width 1280px, 55/45 split. Eyebrow GLOBAL PROJECT DELIVERY. H1 “We build. We create. We engineer.” Supporting text “Expert teams delivering technology, creative production and engineering solutions for ambitious businesses.” Primary Start a Project → /contact; secondary Explore Our Work → /work. Right: hero-orbit.svg; use a real showreel later with poster, playback controls and reduced-motion fallback. Mobile stacks copy above visual.
3. Capabilities: light background, eyebrow OUR CAPABILITIES, H2 “Three disciplines. One delivery partner.” Three cards with illustrations, short copy and links to division anchors on /services. Cards stack at mobile.
4. Selected work: light or muted background, H2 “Work that speaks for itself.” Filter All / Technology / Creative / Engineering; 2-column large 16:10 thumbnails, one column mobile. Display actual approved projects only; if none, use a neutral invitation to discuss relevant experience. Never imply abstract SVGs are client work.
5. Experts: midnight section, H2 “Meet the people behind the work.” Three or four approved profiles, role and skills, link to /experts. No invented portrait or credentials. If none approved, show delivery roles rather than people.
6. Process: four numbered steps Discovery, Planning, Production, Delivery. Each has a short explanation and deliverable. On mobile use stacked sequence.
7. Engagement models: cards for Project-Based, Dedicated Experts, Dedicated Teams and White-Label; link to full engagement page.
8. Trust section: verified logos, testimonials or certifications only; omit if unavailable. No invented counters.
9. CTA: blue band, “Have a project in mind?” and button “Discuss Your Project.”
10. Footer: wordmark, description, service groups, navigation, verified contacts, privacy, copyright, link to parent website. Avoid dead links.

### 4. Design system
Use midnight #0C1423, primary #315DE8, ink #111827, muted #475569, silver #E5E7EB, white #FFFFFF, pale #F5F7FB. White text on primary, dark text on pale. Fonts: Manrope or Space Grotesk headings, Inter body, system fallback. Use existing licensed font setup if available. Desktop max content 1280px; 24px gutter mobile, 48px tablet, 64px desktop; section padding 72–112px desktop and 48–64px mobile. H1 clamp(40px, 5.5vw, 76px), H2 clamp(30px, 4vw, 48px), body 16–18px, line height 1.6. Cards radius 12–16px, subtle borders; buttons minimum 44px height. Breakpoints 640, 768, 1024, 1280. Avoid excessive gradients, generic stock photography, scroll hijacking, and heavy 3D. Animations 150–300ms; respect prefers-reduced-motion. Focus rings and WCAG AA contrast. Use meaningful alt text; decorative graphics have empty alt.

### 5. Page templates and interaction
Service detail: breadcrumb, service-specific H1 and CTA, hero media, capability grid, tangible deliverables, workflow, relevant projects, relevant specialists, FAQ accordion, final CTA. Contact links preselect service via query string; validate against allowed slugs.
Work listing: filters in URL query parameters, keyboard-accessible buttons, reset filter, result count, responsive grid. Case study: hero with verified client name or approved anonymized label, scope, role, challenge, approach, deliverables, media gallery with captions, factual outcomes (omit absent data), related team and services. Clearly distinguish company delivery from an expert's prior individual work.
Expert page: role, approved name/photo, expertise, experience and qualifications only when verified, biography, portfolio links, engagement CTA. Do not expose private contact information. No availability promises without current approval.
Industry page: explain customer needs and related services, avoid implying sector experience without evidence. About: approved legal name/location and contact details, transparent delivery model. Engagement page: scope, suitable customer, responsibilities, communication, change-control and CTA; no invented pricing.

### 6. Content and CMS
Use content.json for initial proposed marketing copy, not verified claims. Build typed entities and a repository interface; begin with local JSON, optionally integrate Sanity after credentials are provided. Service: id, slug, division, name, summary, capabilities[], deliverables[], process[], faq[], image, seo, published. Project: slug, title, division, services[], summary, challenge, approach, deliverables[], outcome, clientLabel, attribution, media[], expertRefs[], rightsApproved, publishStatus, featured. Expert: slug, approvedName, role, relationship, bio, skills[], qualifications[], photo, consentApproved, projectRefs[], publishStatus. Industry: slug, title, needs[], serviceRefs[]. Media: src, alt, caption, type, rightsStatus, owner, poster, dimensions. Site settings: approved branding/contact, social links, navigation, legal links, SEO defaults. Inquiry is private server data, not publicly readable CMS content. Enforce unique slugs and required references; draft preview authenticated; production queries only approved content. Use noindex for preview.

### 7. Inquiry flow and security
Fields: name, company, business email, optional website, service, engagement model, budget band (optional), timeframe (optional), project description, privacy acknowledgement. Budget options: under $5k, $5k–10k, $10k–25k, $25k–50k, $50k+, discuss. Validate server-side with Zod or equivalent; normalize input, max lengths, reject unexpected fields, rate-limit using durable store, honeypot and origin checks. Submit through server endpoint; use Resend or existing email provider and optionally HubSpot. Keep secrets server-only. Return success only after durable acceptance; provide error/retry state and accessible validation. No file uploads in MVP; later private object storage, signed upload URLs, size/type limits, malware scanning and access controls. Do not log project descriptions or personal data. Publish approved privacy terms, retention and deletion process. Track form success without sending PII to analytics.

### 8. Engineering and deployment
Inspect repository first. Prefer Next.js App Router + TypeScript + Tailwind; adapt to existing architecture. Suggested structure: app/(marketing)/, app/services/[slug]/, app/work/[slug]/, app/experts/[slug]/, app/api/inquiries/route.ts; components/layout, sections, cards, forms; lib/content, validation, analytics; public/solutions/assets. Shared header, footer, Container, SectionHeading, CTA, ServiceCard, ProjectCard, ExpertCard, Filters, Media, Breadcrumbs. Use server components by default; client components only for interaction. Use optimized responsive images, explicit dimensions, lazy loading below fold, no auto-playing audio. Set title/description, canonical to new subdomain, Open Graph, sitemap and robots; organization and service structured data only where truthful. No duplicated main-site copy; link across sites. Configure separate Vercel project or existing hosting equivalent, preview first, then DNS CNAME according to actual provider instructions and verify HTTPS. Do not replace existing apex DNS. Environment template: SITE_URL, INQUIRY_FROM, INQUIRY_TO, RESEND_API_KEY, optional SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_READ_TOKEN, HUBSPOT_ACCESS_TOKEN, rate-limit credentials. Never commit secrets.

### 9. Acceptance criteria
- Main website remains unchanged; new site has independent navigation and deployment configuration.
- All specified routes render, navigation/CTAs work, invalid slugs return 404, and no placeholder links remain.
- Desktop 1440px, tablet 768px and mobile 375px: no overflow, readable copy, usable filters and menu.
- Keyboard navigation, visible focus, semantic landmarks, accessible labels, reduced motion and contrast checked.
- Filter state shareable, empty states meaningful, draft/unapproved records excluded from production.
- Inquiry validation, rate limit, success/failure and missing-provider scenarios tested; no private data exposed.
- Run project lint, typecheck, production build, unit tests and Playwright smoke tests; report actual results. Aim for Lighthouse mobile performance/accessibility/SEO scores of 90+ on representative pages, not guaranteed until measured.
- Assets licensed or owned, approvals recorded, no misleading statistics or credentials; final business and legal review before launch.

### 10. Delivery priorities
P0: inspect existing repo, confirm domain, navigation, visual tokens, homepage, services, work, experts, contact, approved seed content, functional lead delivery, responsive and accessibility checks. P1: CMS, individual case studies and profiles, industries, engagement pages, SEO and analytics. P2: showreel, advanced media, CRM automation, secure brief upload, multilingual pages. Deliver a preview URL only when actually deployed, file-change summary, setup guide, test report and list of missing content. Do not publish without approval.
