# InternVault – Student Internship Experience Archive

InternVault is a full-stack NoSQL web application for storing and managing student internship experiences. The system is designed for a student assignment, so it focuses on clear CRUD flows, readable UI, and reporting that is easy to explain in class.

## Project Overview

Students can submit internship experiences from different companies, industries, and roles. Each experience entry can look different:

- some records have short summaries while others have much richer details
- some posts include salary information, others do not
- some include many responsibilities and topic mentions
- some include more concerns or positive points than others

The project demonstrates why a document-oriented NoSQL database is a good fit for flexible and variable experience records.

## Why This Topic Is Useful

- It helps juniors understand what internships at different companies actually feel like.
- It builds a reusable archive for preparation and reflection.
- It supports many role types such as software, data, design, consulting, product, and security.
- It naturally creates varied record structures, which is ideal for demonstrating NoSQL.

## Tech Stack

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: Next.js App Router + Route Handlers
- Database: MongoDB + Mongoose
- Charts: Recharts
- Forms: React Hook Form + Zod
- Seed script: `tsx`

## Feature List

- Create new internship experience posts
- Read all experience posts in a searchable/filterable list
- View full experience details
- Update any record including arrays and embedded objects
- Delete experience posts with confirmation
- Dashboard with summary cards and charts
- Analytics page with MongoDB aggregation reports
- Demo data seed script with 20 varied fake records

## Main Pages

1. Dashboard
   - total review posts
   - average difficulty
   - average overall experience
   - number of reviewers open to contact
   - quick charts for industry, status, role category, and average difficulty

2. Internship Experience List
   - keyword search
   - filter by company, role category, status, work mode, year, and difficulty
   - sort by latest, oldest, highest difficulty, and most tasks

3. Add Internship Experience
   - structured form
   - summary text
   - responsibilities list
   - topic mentions list
   - positive points, concerns, and optional salary

4. Experience Detail
   - student info
   - company and role info
   - summary
   - responsibilities
   - topics, salary, and concerns

5. Edit Internship Experience
   - prefilled form
   - editable arrays and embedded objects

6. Reporting / Analytics
   - records by company
   - records by industry
   - most common topics
   - most common good points
   - most common challenges
   - average difficulty by work mode
   - task count distribution
   - monthly trend

## Schema Design

Main collection: `interview_experiences` via the Mongoose model `InterviewExperience`

Important fields:

- `title`
- `studentAlias`
- `university`
- `graduationYear`
- `companyName`
- `companyIndustry`
- `roleTitle`
- `roleCategory`
- `startDate`
- `endDate`
- `workMode`
- `location`
- `difficultyRating`
- `overallExperienceRating`
- `experienceSummary`
- `responsibilityItems[]`
- `topicMentions[]`
- `benefitsMentioned[]`
- `salaryInfo`
- `redFlags[]`
- `isAnonymous`
- `createdAt`
- `updatedAt`

## Why MongoDB / NoSQL Was Selected

Internship experience entries vary by structure.

- One document may be a short summary.
- Another may contain many responsibilities and topic mentions.
- Some experience posts include salary info.
- Some experience posts omit those fields completely.
- Topics, responsibilities, positive points, and concerns are repeated values and are naturally represented as arrays.

This is much more natural in MongoDB than in a rigid SQL table design.

## Why NoSQL Instead of SQL?

- Experience entries vary by structure.
- Arrays and embedded objects are still useful for the optional sections.
- Some posts omit many optional fields.
- Arrays and embedded documents make MongoDB suitable.
- A rigid SQL schema would usually require many related tables and joins.

## How the Schema Demonstrates Flexible Document Structure

- `salaryInfo` is an embedded object that can be empty or populated.
- `responsibilityItems`, `topicMentions`, `benefitsMentioned`, and `redFlags` are arrays that can vary in size.
- Seed data intentionally includes records with different shapes to prove NoSQL flexibility.

## API Routes

- `GET /api/experiences`
- `POST /api/experiences`
- `GET /api/experiences/:id`
- `PUT /api/experiences/:id`
- `DELETE /api/experiences/:id`
- `GET /api/reports/summary`
- `GET /api/reports/topics`
- `GET /api/reports/companies`
- `GET /api/reports/status`

## Local Setup Walkthrough

This section is the quickest way for a friend to run the project and continue working on it.

### 1. Requirements

- Node.js 20 or newer
- npm
- Docker Desktop or a local MongoDB server

### 2. Clone and enter the project

```bash
git clone <your-repo-url>
cd crud\ nosql
```

If the folder name is different on another machine, just `cd` into that folder instead.

### 3. Install dependencies

```bash
npm install
```

### 4. Create the environment file

The app reads `MONGODB_URI` from `.env`.

```bash
cp .env.example .env
```

Current local example:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/crud_nosql
```

If your friend uses MongoDB Atlas, replace that value with the Atlas connection string.

### 5. Start MongoDB

Using Docker:

```bash
docker compose up -d
```

To check that Mongo is running:

```bash
docker compose ps
```

To stop Mongo later:

```bash
docker compose down
```

### 6. Seed demo data

This will clear the current demo records in `interview_experiences` and insert fresh sample data.

```bash
npm run seed
```

### 7. Start the app

```bash
npm run dev
```

Then open:

- [http://localhost:3000](http://localhost:3000)

### 8. Useful development commands

Run type checking:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

Start the production build locally:

```bash
npm run start
```

## Quick Command List

If someone already has the repo and just wants the commands:

```bash
cp .env.example .env
npm install
docker compose up -d
npm run seed
npm run dev
```

## Developer Walkthrough

If your friend wants to continue developing the project, these are the main places to look.

### Main folders

- `app/` : Next.js pages and API routes
- `components/` : reusable UI and form components
- `lib/` : validation, database access, query helpers, reports, utilities
- `models/` : Mongoose schema
- `scripts/` : seed script
- `types/` : shared TypeScript types

### Most important files

- `models/InterviewExperience.ts`
  Defines the MongoDB document shape.

- `lib/interviews.ts`
  Handles create, read, update, delete, filters, and sorting.

- `lib/reports.ts`
  Contains MongoDB aggregation logic for charts and analytics.

- `components/interviews/interview-form.tsx`
  Main create/edit form.

- `app/api/experiences/route.ts`
  API route for list and create.

- `app/api/experiences/[id]/route.ts`
  API route for get, update, and delete by id.

- `scripts/seed.ts`
  Regenerates fake demo data.

### Current document shape in MongoDB

The app now stores experience-oriented fields, not interview-round fields.

- `startDate`
- `endDate`
- `workMode`
- `experienceSummary`
- `responsibilityItems`
- `topicMentions`
- `benefitsMentioned`
- `salaryInfo`
- `redFlags`

### If your friend wants to change the form

1. Update validation in `lib/validation.ts`
2. Update the form UI in `components/interviews/interview-form.tsx`
3. Update mapping in `lib/form-mappers.ts`
4. Update the schema in `models/InterviewExperience.ts`
5. Update query/report logic if the field is searchable or used in charts

### If your friend wants to change the seed data

Edit:

- `scripts/seed.ts`

Then run:

```bash
npm run seed
```

### If your friend wants to inspect the database directly

The collection used by the app is:

```text
interview_experiences
```

Recommended tools:

- MongoDB Compass
- `mongosh`

## Seed Instructions

The seed script inserts 20 realistic fake records across:

- Agoda
- LINE MAN Wongnai
- SCB
- KBTG
- Accenture
- PTT Digital
- Huawei
- startups
- consulting firms
- telecom companies
- e-commerce companies

Run:

```bash
npm run seed
```

The script clears the current demo records first and then inserts the fresh sample dataset.

## Sample Reports

- count by company
- count by industry
- count by work mode
- most common topics
- most common good points
- most common challenges
- average difficulty by work mode
- distribution of task counts
- monthly trend of experience posts

## Screenshots Placeholder Section

Add screenshots here before submission:

- Dashboard page
- Experience list page
- Add experience form
- Experience detail page
- Edit page
- Reports page
- MongoDB Compass showing document structure

## Limitations

- No login or role-based access control
- Search uses regex/text-like matching and is not intended for large-scale production use
- Reports are built for assignment clarity, not enterprise BI depth

## Future Improvements

- Bookmark favorite interview entries
- Duplicate record button
- Printable or PDF-ready detail page
- Better tag cloud visualization
- Saved filter presets
- Richer charts and export options
