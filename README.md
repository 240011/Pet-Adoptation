# PetAdopt Nepal

A dog & cat adoption platform prototype for Nepal, built with:

- **Frontend:** React 18 + React Router, bundled with Vite
- **Backend:** Node.js + Express (REST API, in-memory mock data)

Every button and page is wired up and works end to end — see "What's functional" below.

## Project structure

```
petadopt-nepal/
├── backend/                  Node/Express API
│   ├── data/                 Mock pets, shelters & applications data
│   ├── routes/               /api/pets, /api/shelters, /api/applications
│   └── server.js
└── frontend/                 React app (Vite)
    └── src/
        ├── components/       Navbar, Footer, PetCard, ApplyModal
        ├── context/           AppContext — auth, saved pets, messages (persisted to localStorage)
        ├── pages/             Home, FindPet, PetDetails, Shelters, ShelterDetails,
        │                      Stories, Login, Dashboard, SavedPets, Applications,
        │                      Messages, Profile
        ├── api.js             fetch() wrapper for the backend
        └── styles.css
```

## Running it locally

You'll need Node.js 18+ installed.

**1. Start the backend API** (in one terminal):
```bash
cd backend
npm install
npm run dev
# → API running at http://localhost:4000
```

**2. Start the frontend** (in another terminal):
```bash
cd frontend
npm install
npm run dev
# → App running at http://localhost:5173
```

The Vite dev server proxies any request to `/api/*` straight through to the
Express server on port 4000, so the React app just calls `fetch("/api/pets")`
etc. without worrying about CORS or ports.

## API endpoints

| Method | Path                    | Description                                          |
|--------|--------------------------|-------------------------------------------------------|
| GET    | `/api/health`            | Health check                                          |
| GET    | `/api/pets`               | List pets — `?species=`, `?location=`, `?size=`, `?q=` |
| GET    | `/api/pets/:id`            | Single pet profile                                    |
| GET    | `/api/shelters`            | List shelters                                         |
| GET    | `/api/shelters/:id`        | Single shelter + its pets                             |
| GET    | `/api/applications`        | List adoption applications                            |
| POST   | `/api/applications`        | Submit a new adoption application                     |

## What's functional

- **Home** — the search panel navigates to Find a Pet with your filters applied; "Browse Dogs"/"Browse Cats" preset the species filter; all pet cards, links, and the CTA buttons route correctly.
- **Find a Pet** — species, age, size, and location filters all actually filter the live list from the API; sorting re-orders results; pagination is real (4 pets/page); "Reset Filters" works; the search box re-queries the backend.
- **Pet Profile** — thumbnail gallery is clickable; **Save Pet** persists (via localStorage) and is reflected everywhere (Dashboard, Saved Pets, other pet cards); **Apply to Adopt** opens a real form that POSTs to the backend and creates a trackable application; **Contact Shelter** opens a live conversation in Messages; **View Shelter** goes to that shelter's profile.
- **Shelters / Shelter Profile** — location filter chips work; "View Shelter" opens a full profile with real stats and that shelter's live pet listings.
- **Sign In / Create Account** — mock authentication: signing in or creating an account (or "Continue with Google") logs you in and takes you to the Dashboard; the navbar updates to show you're signed in; "Forgot password?" gives inline feedback; form validation shows real errors.
- **Dashboard** — sidebar links go to real pages (Saved Pets, My Applications, Messages, Profile); stat cards are clickable shortcuts; shows your actual saved pets and application status.
- **Saved Pets** — lists whatever you've actually saved, with a working Remove button.
- **My Applications** — pulls real submitted applications from the backend and renders a live status timeline.
- **Messages** — pick a shelter conversation, type a message, and send it; a mock shelter auto-reply arrives immediately. Conversations persist across reloads (localStorage).
- **Profile** — edit your name/email and sign out.

## Pets & shelters currently in the mock data

18 pets (11 dogs, 7 cats) across Kathmandu, Lalitpur, and Bhaktapur, covering
puppies/kittens, adults, and seniors, small/medium/large sizes — enough
variety to actually exercise every filter on the Find a Pet page. 5 shelters
back them, including a dogs-only foster network and a cats-only sanctuary.
Add more by editing `backend/data/pets.js` / `backend/data/shelters.js` —
each pet just needs a unique `id` and a `shelterId` matching a shelter in
that file.


## Extending it

Not yet built: the pet-matching quiz, the shelter-side dashboard (pet
management, applications review, analytics), and the admin dashboard from
the original spec. Data lives in `backend/data/*.js` (pets/shelters) and
in-memory + localStorage (applications list is server-side; saved pets and
messages are client-side) — swap in a real database and real auth before
using this beyond a prototype.
