# Agent Instructions --- Doomsday Website

## 1. Project Overview

Build a simple, responsive, informational website about **Doomsday**.

The website should act as a beginner-friendly knowledge hub that
explains what the term *doomsday* means, explores major end-of-world
scenarios, separates scientific evidence from myths and speculation, and
provides practical, calm preparedness information.

The goal is to make the topic easy to explore and understand. Keep the
tone educational, factual, neutral, and non-sensational. Do not present
predictions, conspiracy theories, or fictional scenarios as established
facts.

**Important design instruction:** Before implementing the UI, read and
follow `design.md`. It is the source of truth for the website's visual
design, layout, colors, typography, spacing, components, and interaction
patterns. Do not invent a competing design system. If a design detail is
not specified there, choose a simple solution that fits the existing
design.

## 2. Main Objectives

-   Create a clean and easy-to-navigate website.
-   Organize Doomsday-related information into clear categories.
-   Make content readable on desktop, tablet, and mobile.
-   Provide search or category-based browsing if it can be implemented
    simply.
-   Use reusable React components and maintainable code.
-   Keep the project easy for a beginner to understand and extend.
-   Prefer free services and free-tier tools. Do not add paid services
    as dependencies.

## 3. Recommended Technology Stack

Use the following stack unless the existing project already uses an
equivalent setup.

### Frontend

-   **React.js** --- build the user interface.
-   **Vite** --- frontend development server and build tool.
-   **CSS** --- styling; follow `design.md` and avoid unnecessary UI
    libraries.
-   **React Router** --- use only if multiple page routes are needed.

### Backend

-   **Node.js** --- JavaScript runtime.
-   **Express.js** --- provide API endpoints and handle server-side
    logic.
-   **dotenv** --- load environment variables.
-   **cors** --- configure frontend/backend communication during
    development.

### Database

Use **Supabase PostgreSQL Free Plan** as the default database.

Why: - Provides a hosted PostgreSQL database. - Has a free tier suitable
for a small learning project. - Offers a browser-based dashboard for
managing tables and records. - Can be accessed from the Express backend
using a PostgreSQL client.

Use the `pg` package to connect the Express backend to Supabase through
its database connection string. Keep database credentials on the backend
in environment variables. Never expose the database password or
privileged credentials in frontend code.

If Supabase setup becomes unnecessarily complex, SQLite is an acceptable
local-development fallback. Do not introduce multiple databases into the
same implementation.

**Free-tier note:** Free-plan limits and policies can change. Check the
provider's current limits before deployment; do not promise unlimited
storage or permanent availability.

## 4. Website Content and Sections

Create the following sections. They may be separate pages or sections on
a single scrolling page, depending on `design.md`.

### A. Home

-   Clear introduction to the website.
-   Short explanation of what "Doomsday" means.
-   Featured topics or categories.
-   Links to explore the main content sections.

### B. What Is Doomsday?

Explain: - Meaning and origin of the term. - How the term is used in
religion, culture, history, and modern discussions. - Difference between
a literal end-of-world event and the broader idea of a major global
catastrophe.

### C. Possible Doomsday Scenarios

Create informative entries for topics such as: - Asteroid or comet
impact. - Nuclear conflict. - Global pandemic. - Climate-related global
risks. - Supervolcanic eruption. - Solar storms and major space-weather
events. - Artificial intelligence risks. - Other scientifically
discussed existential or global catastrophic risks.

For every scenario, use a consistent content structure: 1. Overview. 2.
How it could happen. 3. What science currently says. 4. Potential
effects. 5. Prevention, mitigation, or preparedness. 6. Reliable
references.

Clearly distinguish between scientifically supported risks, uncertain
possibilities, and fictional speculation.

### D. Historical Events and Predictions

-   Discuss notable historical fears and predictions about the end of
    the world.
-   Explain what happened and what did not happen.
-   Avoid mocking beliefs or presenting unsupported claims as fact.
-   Include dates and sources where relevant.

### E. Science and Research

-   Explain how scientists study global catastrophic risks.
-   Include accessible explanations of probability, uncertainty, risk,
    and impact.
-   Link to credible research organizations and scientific sources.
-   Make clear when a topic is uncertain or debated.

### F. Survival and Preparedness

Provide general, practical, non-alarmist guidance: - Basic emergency
kit. - Drinking water and food planning. - First-aid basics. - Emergency
communication. - Family contact and meeting plans. - Reliable emergency
information sources.

Keep advice general and safety-focused. Do not encourage dangerous
improvisation, illegal activity, or panic buying.

### G. Frequently Asked Questions

Possible questions: - What does Doomsday mean? - Is Doomsday actually
going to happen? - Which global risks are scientifically recognized? -
Can scientists predict the end of the world? - What is the difference
between an extinction-level event and a global catastrophe? - How can an
ordinary person prepare for emergencies?

### H. About

-   Explain the educational purpose of the website.
-   State that the website is an informational project, not an
    emergency-response service or a source of guaranteed predictions.

## 5. Database Design

Keep the database small and straightforward. Do not create tables that
are not needed.

### `categories`

  Column        Type                  Notes
  ------------- --------------------- --------------------
  id            SERIAL PRIMARY KEY    Unique category ID
  name          VARCHAR(100)          Category name
  slug          VARCHAR(120) UNIQUE   URL-friendly name
  description   TEXT                  Short description

### `articles`

  Column        Type                  Notes
  ------------- --------------------- --------------------------------
  id            SERIAL PRIMARY KEY    Unique article ID
  category_id   INTEGER               Foreign key to `categories.id`
  title         VARCHAR(200)          Article title
  slug          VARCHAR(220) UNIQUE   URL-friendly title
  summary       TEXT                  Short introduction
  content       TEXT                  Main article content
  image_url     TEXT                  Optional image URL
  created_at    TIMESTAMPTZ           Creation timestamp
  updated_at    TIMESTAMPTZ           Last update timestamp

### `sources`

  Column       Type                 Notes
  ------------ -------------------- ------------------------------
  id           SERIAL PRIMARY KEY   Unique source ID
  article_id   INTEGER              Foreign key to `articles.id`
  title        VARCHAR(200)         Source title
  url          TEXT                 Source URL
  publisher    VARCHAR(150)         Organization or publisher

Add appropriate foreign keys and indexes. Use parameterized SQL queries.
Seed the database with a small number of sample categories and articles
so the website has content during development.

Do not add user accounts, authentication, comments, likes, or an admin
dashboard in the first version unless explicitly requested.

## 6. Suggested API Endpoints

Build a small REST API in Express.

  Method   Endpoint                         Purpose
  -------- -------------------------------- --------------------------------------
  GET      `/api/health`                    Check whether the backend is running
  GET      `/api/categories`                Get all categories
  GET      `/api/articles`                  Get all articles
  GET      `/api/articles/:slug`            Get one article by slug
  GET      `/api/articles?category=:slug`   Filter articles by category
  GET      `/api/search?q=:term`            Search article titles and summaries

Use suitable HTTP status codes and return consistent JSON responses.
Validate query parameters and handle missing records gracefully.

## 7. Suggested Project Structure

Keep frontend and backend clearly separated.

``` text
doomsday-website/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── .env.example
│   └── package.json
├── database/
│   ├── schema.sql
│   └── seed.sql
├── design.md
├── AGENT.md
└── README.md
```

Adapt the structure if the repository already has a sensible convention.
Do not move or overwrite existing files unnecessarily.

## 8. UI and UX Requirements

-   Read `design.md` before creating or changing any UI.
-   Follow its design tokens, layout guidance, and component
    specifications.
-   Ensure the website is responsive.
-   Use semantic HTML and accessible labels.
-   Provide visible loading, empty, and error states.
-   Use consistent navigation across pages.
-   Make article content easy to scan with headings, paragraphs, lists,
    and source links.
-   Optimize images and provide useful alt text.
-   Avoid excessive animations, clutter, and distracting effects.
-   Do not use placeholder buttons that do nothing.

If `design.md` conflicts with a generic recommendation in this file,
follow `design.md` for visual and interaction design.

## 9. Content Quality and Source Rules

-   Prefer credible sources such as scientific agencies, universities,
    peer-reviewed research, and established international organizations.
-   Add source links to factual articles.
-   Do not fabricate statistics, quotes, scientific consensus, or
    citations.
-   Include publication or update dates when useful.
-   Label uncertain claims and distinguish facts from hypotheses.
-   Avoid sensational headlines and fear-based language.
-   Do not imply that any particular date for the end of the world is
    known or scientifically established.
-   Use original summaries rather than copying large sections from
    external websites.

## 10. Security and Engineering Rules

-   Store secrets in `.env`; commit only `.env.example`.
-   Add `.env` to `.gitignore`.
-   Never put database credentials in React code.
-   Use parameterized queries to prevent SQL injection.
-   Validate and sanitize user input, especially search queries and URL
    parameters.
-   Configure CORS for the intended frontend origin.
-   Add basic error handling without exposing stack traces or secrets to
    users.
-   Keep dependencies minimal and use maintained packages.
-   Do not add authentication unless the project requirements change.

## 11. Development Order

Implement the project in small, verifiable steps:

1.  Inspect the existing repository and read `design.md`.
2.  Confirm the project structure and initialize React + Vite if needed.
3.  Build the main layout and responsive UI using the design in
    `design.md`.
4.  Create the Express backend and health-check endpoint.
5.  Configure Supabase PostgreSQL and create the schema.
6.  Add seed data for categories, articles, and sources.
7.  Connect the frontend to the API.
8.  Implement article listing, category filtering, article details, and
    search.
9.  Add loading, empty, and error states.
10. Test the main user flows and fix responsive or console errors.
11. Write setup and run instructions in `README.md`.

After each major step, run the project and check that the implementation
works before moving on.

## 12. Definition of Done

The first version is complete when:

-   The React website starts successfully.
-   The Express API starts successfully.
-   The backend can connect to the database.
-   Categories and articles load from the API.
-   A visitor can browse categories and open an article.
-   Search works.
-   The website is usable on mobile and desktop.
-   UI styling follows `design.md`.
-   No secrets are committed.
-   The README explains installation, environment variables, database
    setup, and how to run both applications.

## 13. Final Instruction to the Coding Agent

Start by inspecting the repository and reading **`design.md`**. Then
implement the smallest complete working version of the Doomsday
information website using the stack and requirements above.

Do not build unnecessary features. Do not replace the design with your
own. If an important requirement is ambiguous, inspect the existing
project first and make the simplest reasonable choice; ask for
clarification only when implementation would otherwise be blocked.
