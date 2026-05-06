# OpportunityAtlas

OpportunityAtlas is a professional SaaS/MVP concept for local business opportunity audits. It is designed as a passive-validation portfolio project: clients can review the concept, inspect sample deliverables, and submit pilot interest through an email-based request flow.

## Current Positioning

- Demo project / pilot interest only
- No payment collection in this version
- No login or stored client database in this version
- Sample dashboard, sample report, and admin demo use placeholder data

## Features

- Conversion-focused landing page for local service businesses
- Business audit pricing ladder: $79, $130, and $380
- Email-based pilot request form
- Sample audit report page
- Mock admin dashboard page
- Dashboard-style charts and opportunity scoring preview
- Clear privacy and sample-data disclaimers
- Responsive design for mobile and desktop

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Recharts
- lucide-react

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

## Verification

```bash
npm run lint
npm run build
```

Both checks currently pass.

## Future Roadmap

- Add Stripe payment links or checkout
- Add authenticated client/admin accounts
- Store audit requests in a database
- Generate downloadable PDF reports
- Add CRM or email automation integration
- Replace placeholder dashboard data with approved business-data sources
