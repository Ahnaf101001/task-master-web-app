# Task Master Web App

A gamified fitness tracking web app built with React, Firebase, Tailwind CSS, and DaisyUI.

**Live:** https://task-master-web-app.web.app  
**GitHub:** https://github.com/Ahnaf101001/Task-Master-Web

---

## 🐛 Bugs Fixed (8 Total)

### Bug 1 — DashBoard.jsx: `tasks` used before defined + broken forEach dependency array
- **File:** `src/Routes/Dash Board/DashBoard.jsx`
- **Problem:** `useLoaderData()` result (`tasks`) was referenced inside a `useEffect` declared *before* it. The `[storedExperience]` array was passed as a **second argument to `forEach`** instead of being the `useEffect` dependency array — a silent JavaScript error.
- **Fix:** Moved `const tasks = useLoaderData()` before all `useEffect` calls. Merged the two task-dependent effects into one with `[tasks]` as the correct dependency.

### Bug 2 — Root.jsx: Wrong background image import path
- **File:** `src/Root.jsx`
- **Problem:** `import backGroundImage from '../src/assets/images/Home-bg.jpg'` — the `../src/` prefix is wrong when the file is already inside `src/`. The background breaks on build.
- **Fix:** Use `import backGroundImage from './assets/Home-bg.jpg'` if you have the image file. Otherwise use a CSS gradient fallback (as done in this fix).

### Bug 3 — Error.jsx: Typo "Go Bact To Home"
- **File:** `src/Error/Error.jsx`
- **Fix:** Corrected to "Go Back To Home".

### Bug 4 — TaskDetails.jsx: useEffect references `task` before it's defined
- **File:** `src/Routes/Tasks Details/TaskDetails.jsx`
- **Problem:** `useEffect(() => { document.title = \`TM | ${task.name}\` })` was called before `const task = tasks.find(...)`.
- **Fix:** Moved `const task = tasks.find(...)` above the `useEffect`, added `if (task)` guard and a "not found" fallback render.

### Bug 5 — ProductDetails.jsx: Same issue as Bug 4
- **File:** `src/Routes/Product Details/ProductDetails.jsx`
- **Fix:** Same solution — `const shop = shops.find(...)` moved above `useEffect`.

### Bug 6 — SignIn.jsx: Navigates to home even when email is NOT verified
- **File:** `src/Routes/Sign In/SignIn.jsx`
- **Problem:** `navigate('/')` was called unconditionally after login, even when the toast said "please verify your email" — letting unverified users into the app.
- **Fix:** `navigate('/')` is now only called inside `if (result.user.emailVerified)`. Unverified users are signed out immediately.

### Bug 7 — EventsSection, ShopSection, TasksSection: Copy-pasted wrong descriptions
- **Problem:** All three sections showed identical copy-pasted parkour event text.
- **Fix:** Each section now has its own correct description.

### Bug 8 — Loader fetch paths: Missing leading slash
- **Files:** `src/main.jsx` and all section fetch calls
- **Problem:** `fetch('shops.json')`, `fetch('../shops.json')` don't reliably resolve to public folder files in all environments/builds.
- **Fix:** All fetch calls use `/shops.json`, `/tasks.json`, `/events.json` (absolute path from root).

---

## 🚀 Setup & Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/task-master-web-app.git
cd task-master-web-app

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
```

Open http://localhost:5173

---

## 🔑 Firebase Setup (Required)

1. Go to https://console.firebase.google.com
2. Create project → **task-master-web-app**
3. Add a Web App, copy config values
4. Enable **Authentication** → Sign-in methods:
   - Email/Password ✅
   - Google ✅
   - GitHub ✅ (requires GitHub OAuth app)
5. In `src/firebase/firebase.config.js`, replace the config values OR create a `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 📤 Push to GitHub

```bash
# First time setup
git init
git add .
git commit -m "Initial commit — all bugs fixed"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-master-web-app.git
git push -u origin main

# Subsequent pushes
git add .
git commit -m "Your message"
git push
```

---

## 🌐 Deploy to Firebase Hosting (Live URL)

```bash
# Step 1: Build the project
npm run build

# Step 2: Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Step 3: Login to Firebase
firebase login

# Step 4: Initialize Firebase Hosting
firebase init
# Choose: Hosting
# Use existing project: task-master-web-app
# Public directory: dist
# Single page app: YES
# Overwrite dist/index.html: NO

# Step 5: Deploy!
firebase deploy
```

Your app will be live at: **https://task-master-web-app.web.app**

---

## 📁 Project Structure

```
task-master-web-app/
├── public/
│   ├── events.json
│   ├── shops.json
│   ├── tasks.json
│   └── vite.svg
├── src/
│   ├── Auth Provider/
│   │   └── AuthProvider.jsx
│   ├── Error/
│   │   └── Error.jsx
│   ├── firebase/
│   │   └── firebase.config.js
│   ├── local storage/
│   │   ├── LevelExpStorage.js
│   │   ├── ShopStorage.js
│   │   └── TaskStorage.js
│   ├── Routes/
│   │   ├── Dash Board/DashBoard.jsx     ← Bug 1 fixed
│   │   ├── Events/Events.jsx
│   │   ├── Home/Home.jsx
│   │   ├── Orders/Orders.jsx
│   │   ├── Private Route/PrivateRoute.jsx
│   │   ├── Product Details/ProductDetails.jsx  ← Bug 5 fixed
│   │   ├── Profile/Profile.jsx
│   │   ├── Shop/Shop.jsx
│   │   ├── Sign In/SignIn.jsx           ← Bug 6 fixed
│   │   ├── Sign Up/SignUp.jsx
│   │   ├── Tasks/Tasks.jsx
│   │   ├── Tasks Details/TaskDetails.jsx ← Bug 4 fixed
│   │   └── Update Profile/UpdateProfile.jsx
│   ├── Shared/
│   │   ├── Banner/Banner.jsx
│   │   ├── Footer/Footer.jsx
│   │   └── Nav Bar/NavBar.jsx
│   ├── utilities/
│   │   ├── event cards/Event.jsx
│   │   ├── events section/EventsSection.jsx  ← Bug 7 fixed
│   │   ├── shop cards/ShopCards.jsx
│   │   ├── shop section/ShopSection.jsx      ← Bug 7+8 fixed
│   │   ├── tasks cards/TasksCards.jsx
│   │   └── tasks section/TasksSection.jsx    ← Bug 7+8 fixed
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx                         ← Bug 8 fixed
│   └── Root.jsx                         ← Bug 2 fixed
├── .eslintrc.cjs
├── .gitignore
├── firebase.json
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 🛠 Tech Stack

- **React 18** — UI framework
- **React Router DOM v6** — routing
- **Firebase v10** — authentication & hosting
- **Tailwind CSS + DaisyUI** — styling
- **Recharts** — XP bar chart on dashboard
- **React Toastify** — notifications
- **React Hook Form** — update profile form
- **React Icons** — icons throughout

---

## ⚠️ Important Notes

1. **Email verification is required** to log in. After registering, check your email and click the verification link before logging in.
2. **Tasks page** requires login (PrivateRoute). You'll be redirected to sign in if not logged in.
3. **Background image** — place your `Home-bg.jpg` in `src/assets/` and update `Root.jsx` import if you want the custom background.
4. All JSON data files must be in the **`public/`** folder, not `src/assets/`.
