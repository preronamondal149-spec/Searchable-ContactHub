# ContactHub

## Searchable Contact Directory

ContactHub is a web-based contact directory developed as an internship project.

It allows users to search and filter mentors, judges, and sponsors using hardcoded sample data.

## Features

- Search contacts by name, organization or designation
- Filter contacts by category
- Display professional contact information
- Hardcoded sample data
- Type-safe contact definitions
- Professional header
- Interactive search and category filter components
- Reusable contact cards
- Clickable email and phone links

## Contact Categories

- All
- Mentors
- Judges
- Sponsors

## Technology Stack

- React.js
- TypeScript
- Vite
- CSS
- Lucide React

## Project Structure

```text
src/
├── components/
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── CategoryFilter.tsx
│   └── ContactCard.tsx
├── data/
│   └── contacts.ts
├── types/
│   └── Contact.ts
├── styles/
│   ├── Header.css
│   ├── SearchBar.css
│   ├── CategoryFilter.css
│   └── ContactCard.css
├── assets/
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Sample Contact Data

The application contains 9 fictional sample contacts.

- 3 Mentors
- 3 Judges
- 3 Sponsors

Each contact includes an ID, name, email, phone number, category, organization, designation and card background color.

## Completed Components

### Header
- ContactHub branding
- Contact directory icon
- Project subtitle

### Search Bar
- Controlled search input
- Search icon
- Search callback

### Category Filter
- All, Mentors, Judges and Sponsors buttons
- Active category highlighting
- Category icons

### Contact Card
- Contact initials avatar
- Name and designation
- Category badge
- Organization details
- Clickable email and phone links
- Hover effects

## Project Status

- [x] Phase 1: Project initialization
- [x] Phase 2: Folder structure
- [x] Phase 3: Contact types
- [x] Phase 4: Sample contact data
- [x] Phase 5: Header component
- [x] Phase 6: Search bar
- [x] Phase 7: Category filters
- [x] Phase 8: Contact cards
- [ ] Phase 9: Application integration
- [ ] Phase 10: CSS styling
- [ ] Phase 11: Responsive design
- [ ] Phase 12: Testing
- [ ] Phase 13: GitHub upload
- [ ] Phase 14: Vercel deployment

## Installation

```bash
npm install
npm run dev
```

## Deployment

Planned deployment on Vercel.

## Project Purpose

This project demonstrates frontend development, component-based architecture, TypeScript, searching, filtering, and responsive web design.

### Role-Based Contact Directory

- Public users can view, search and filter contacts.
- Admins can add, edit and delete contacts.
- Modern contact cards are shared across user roles.
- Supabase provides persistent database storage.
- Supabase Row Level Security restricts database
  modifications to authorized administrators.
  ### Admin Dashboard

- Admin-only dashboard.
- Displays total contact count.
- Displays category-wise contact statistics.
- Automatically updates after contact changes.
- Responsive dashboard cards.

### Contact Management Notifications

- Custom delete confirmation popup.
- Cancel option to prevent accidental deletion.
- Success notifications for adding contacts.
- Success notifications for editing contacts.
- Success notifications for deleting contacts.
- Notifications automatically disappear after 3 seconds.

### Improved Admin Login

- Modern responsive login interface.
- Email and password authentication.
- Show/hide password functionality.
- Admin access verification.
- Loading and error messages.

# ContactHub

ContactHub is a modern, searchable contact directory built using React, TypeScript, Vite and Supabase.

## Features

### Public User
- View all contacts
- Search contacts
- Filter contacts by category
- Responsive modern interface

### Admin
- Secure admin login
- Add new contacts
- Edit existing contacts
- Delete contacts with confirmation
- View dashboard statistics
- Success notifications

## Contact Categories
- Mentors
- Judges
- Sponsors

## Tech Stack
- React.js
- TypeScript
- Vite
- CSS
- Lucide React
- Supabase
- Git & GitHub
- Vercel

## Database

Supabase is used for:
- Permanent contact storage
- Admin authentication
- Database access control
- Contact management

## Project Structure

src/
- components/
- styles/
- lib/
- types/
- data/
- App.tsx
- main.tsx

## Installation

Clone the repository and open the project folder.

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Run Locally

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Deployment
- Vercel

## Author
ContactHub Project