# HireGrid — Project Setup Guide

## Folder Structure
```
hiregrid/
├── index.html          ← Landing page
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── firebase-config.js  ← 🔴 Add your Firebase credentials here
│   ├── db-seed.js          ← Run once to set up Firestore collections
│   └── app.js              ← Main app logic
└── pages/                  ← Add future pages here (login.html, jobs.html, etc.)
```

---

## Step 1 — Create Your Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"** → name it `hiregrid` → Continue
3. Disable Google Analytics (not needed for now) → **Create project**

---

## Step 2 — Register Your Web App

1. In your Firebase project, click the **`</>`** (Web) icon
2. Give it the nickname `hiregrid-web` → Click **Register app**
3. Copy the `firebaseConfig` object that appears
4. Open `js/firebase-config.js` and paste it in (replacing the placeholder values)

---

## Step 3 — Enable Firebase Services

In the Firebase console left sidebar:

**Authentication:**
- Click **Authentication** → **Get started**
- Enable **Email/Password**
- Enable **Google** (optional for now)

**Firestore:**
- Click **Firestore Database** → **Create database**
- Choose **Start in test mode** (allows read/write during development)
- Pick a region close to you (e.g., `europe-west1`)

---

## Step 4 — Seed Your Database

1. Open `js/db-seed.js`
2. Uncomment the last line: `// seedDatabase();`
3. Open `index.html` in a browser (via VS Code Live Server)
4. Open browser DevTools → Console — you should see ✅ success
5. Re-comment that line immediately after (you only need to run it once!)
6. Check your Firestore console — you'll see all 6 collections created

---

## Step 5 — Open in VS Code

Install the **Live Server** extension in VS Code, then right-click `index.html` → **Open with Live Server**.

---

## Firestore Collections (from SRS)

| Collection     | Purpose                                      |
|----------------|----------------------------------------------|
| `users`        | Auth info + role (jobSeeker / employer)      |
| `jobSeekers`   | Full profile: skills, experience, education  |
| `employers`    | Company/individual profile + verification    |
| `jobs`         | All job postings                             |
| `applications` | Job seeker ↔ job link + application status  |
| `internships`  | Internship-specific details                  |

---

## Next Pages to Build (suggested order)

1. `pages/register.html` — Sign up (job seeker or employer)
2. `pages/login.html` — Login
3. `pages/jobs.html` — Browse job listings (reads from Firestore)
4. `pages/post-job.html` — Employer posts a job (writes to Firestore)
