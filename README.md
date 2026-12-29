# The Nesting Place

Website for **The Nesting Place**, a child therapy centre in Dugri, Ludhiana, Punjab. It helps parents and caregivers of children with special needs learn about our therapies, see our space and get in touch easily.

## Quick facts

- **Location:** #822, Phase 2, Urban Estate, Dugri, Ludhiana, Punjab
- **Phone / WhatsApp:** +91 86993 28455
- **Email:** thenestingplace01@gmail.com
- **Instagram:** [@thenestingplace_01](https://www.instagram.com/thenestingplace_01/)
- **Facebook:** [The Nesting Place](https://www.facebook.com/share/1buoixAQgG/)
- **Led by:** Gurpreet Kaur, RCI-certified special educator with 12 years of experience

## Pages

- **Homepage** — hero, therapies overview, photo gallery of the centre, values and getting-started steps.
- **About Us** — our story, founder introduction, values (with Lucide React icons) and mission.
- **Services** — a listing page plus a dynamic page for each therapy:
  Special Education, Early Intervention, Speech Therapy, Sensory Integration, Occupational Therapy, Behavioural Therapy and the Parents Training Programme.
- **Contact** — click-to-call and WhatsApp cards, Google Maps embed, social links and contact details.
- **Privacy Policy** — how enquiries and anonymous visit statistics are handled.

## Tech stack

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router)
- React 19 and TypeScript
- Vite 8
- Tailwind CSS v4 (configured in `src/styles.css`)
- Radix UI / shadcn-style components
- Lucide React icons
- Supabase for storing contact form submissions
- Resend for email notifications
- Vitest and Testing Library for tests

## Getting started

You need Node.js (v20 or newer recommended) and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

The development server prints the local URL when it starts.

### Environment variables

Create a `.env` file in the project root. The contact form needs the Supabase values below, and optionally a Resend key for email notifications:

```sh
SUPABASE_PROJECT_ID=""
SUPABASE_PUBLISHABLE_KEY=""
SUPABASE_URL=""
VITE_SUPABASE_PROJECT_ID=""
VITE_SUPABASE_PUBLISHABLE_KEY=""
VITE_SUPABASE_URL=""

# Optional: when set, new enquiries are also emailed to the owner
RESEND_API_KEY=""
```

The contact form validates the submission, saves it to the `contact_submissions` table in Supabase first, and then sends an email through Resend. Storing the lead before emailing means enquiries are not lost if email delivery fails.

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview the production build |
| `npm run test`    | Run the Vitest test suite    |
| `npm run lint`    | Lint the codebase            |
| `npm run format`  | Format with Prettier         |

## Project structure

```text
src/
  assets/          Hero image and gallery photos (src/assets/gallery)
  components/site/ Header, footer, page hero and call-to-action band
  components/ui/   Reusable UI primitives
  lib/             Site details, services content, contact schema and server function
  routes/          TanStack Router file-based pages
  styles.css       Tailwind v4 theme, colors, fonts and animations
public/            Favicon and robots.txt
images/            Original source photos used for the homepage gallery
```

## Content notes

- Shared business details and therapy content live in `src/lib/site.ts`.
- There is one dynamic route (`src/routes/services.$slug.tsx`) for every therapy page; adding a service in `SERVICES` creates its page automatically.
- The homepage gallery images live in `src/assets/gallery` and open in a lightbox on click.
- The privacy policy intentionally contains no third-party analytics or platform references beyond the hosting and email services used to run the site.
