# InternVault Report Template

## 1. Software Design

### What the application does

InternVault is a web-based NoSQL system for storing and managing completed internship interview review posts submitted by students.
Users can create, view, search, update, and delete review posts, and can also view analytics and summary reports.

### Key features

- Create interview review posts
- Read and search review posts
- Update records including nested arrays
- Delete records
- View dashboard and analytics reports

### Overall system design / architecture

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: Next.js Route Handlers
- Database: MongoDB
- ODM: Mongoose
- Form handling: React Hook Form + Zod
- Reporting: MongoDB aggregations + Recharts

### NoSQL database design / schema model

Main collection: `interview_experiences`

Key NoSQL elements:

- `interviewRounds` is an array of embedded subdocuments
- `salaryInfo` is an embedded object
- `preparationResources` and `attachments` are embedded arrays
- `tags`, `skillsTested`, and `tipsForJuniors` are arrays
- different documents can omit optional fields

This design suits MongoDB because each review post can have a different structure.

## 2. Implementation Details

### Important source code / components

- `models/InterviewExperience.ts`
- `lib/interviews.ts`
- `lib/reports.ts`
- `app/api/experiences/route.ts`
- `app/api/experiences/[id]/route.ts`
- `components/interviews/interview-form.tsx`
- `app/page.tsx`
- `app/reports/page.tsx`

### Evidence of correctness

- Add a new review post and show it in the list
- Search by company name, tags, skills, or topic
- Edit a record and show updated nested values
- Delete a review post and confirm removal
- Show reporting cards and charts updated from MongoDB data

### Screenshots to include

- Dashboard
- Interview list
- Add interview form
- Detail page
- Edit page
- Reports page
- MongoDB Compass document view

### Demonstration of CRUD and reporting

- Create:
  Submit a new interview experience

- Read:
  View saved review posts

- Search:
  Search company, role, topic, question, tags, or skills

- Update:
  Edit a record including interview rounds and resources

- Delete:
  Delete a review post from the detail page

- Reporting:
  Show summary cards and charts on the dashboard and reports page

## 3. Future Work

- Add bookmarks
- Add printable export page
- Add richer analytics
- Add moderation workflow
- Add login if needed later

## Why NoSQL Instead of SQL?

- Review posts are not uniform
- Some posts have 1 round and some have many
- Topics and questions are repeated nested arrays
- Some fields such as salary and attachments may be missing
- MongoDB handles flexible document shapes better than a rigid table structure
