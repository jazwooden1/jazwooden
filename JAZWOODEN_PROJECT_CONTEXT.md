# Jazwooden - Premium Handmade Wooden Products Website

A responsive, translation-ready (Arabic RTL / English LTR) Single Page Application (SPA) designed for **Jazwooden** (custom and illuminated wooden crafts). Built using static HTML/CSS/JS with a Serverless API backend ready to deploy on **Cloudflare Pages** and sync directly with a free **Google Sheets** database.

---

## 📁 Project Structure

```
jazwooden-web/
├── index.html                  # Core HTML single-page skeleton
├── style.css                   # Premium wood theme visual styling & RTL support
├── app.js                      # Core router, translation mapping & cart controls
├── database.js                 # LocalStorage API interface & Imgbb uploader
├── admin.js                    # Admin panel controllers & CRUD handlers
├── google-sheets-script.js     # Google Apps Script Webhook source code
├── README.md                   # Setup and deployment documentation
└── functions/                  # Cloudflare Pages serverless functions folder
    └── api/
        ├── submit-order.js      # /api/submit-order (Logs orders & sends to Google)
        └── submit-subscription.js # /api/submit-subscription (Logs newsletter signups)
```

---

## 🔒 Full Integration and Original Structure Preservation Rule

The existing Jazwooden project structure is the fixed and authoritative reference for every code change. Every requested modification must be adapted to fit the original architecture. The original architecture must not be changed merely to accommodate a modification.

### Mandatory Pre-Change Integration Review

Before changing any file, function, variable, selector, route, endpoint, field, or dependency, review its direct and indirect integration with the entire project, including:

- All connected pages, views, sections, and navigation flows.
- Shared HTML, CSS, and JavaScript files.
- Global functions, variables, event listeners, IDs, classes, and data attributes.
- Shared components such as the header, footer, menus, forms, dialogs, and admin controls.
- Relative and absolute paths, imports, exports, script loading order, and serverless routes.
- LocalStorage keys, stored object structures, browser sessions, and fallback behavior.
- API endpoints, request and response contracts, Google Sheets webhook payloads, Imgbb integration, and Cloudflare Pages Functions.
- Admin dashboard CRUD operations, translation behavior, RTL/LTR support, cart state, orders, subscriptions, products, categories, settings, and content management.
- Build, local testing, deployment, production hosting, and environment-specific behavior.

Before modifying an existing element, search the complete available codebase for all of its definitions, references, calls, selectors, dependent data, and side effects. If the complete project is not available, never assume that an apparently unused element is safe to remove or rename.

### Original Structure Priority

When a requested change does not naturally fit the current project structure:

1. Do not restructure the project to fit the change.
2. Adjust the implementation of the change so it integrates with the existing structure.
3. Preserve current file names, folder names, paths, function names, variable names, selectors, storage keys, endpoint names, and data contracts.
4. Reuse the project's existing patterns, shared utilities, integration points, and fallback mechanisms.
5. Do not create a parallel component, duplicate function, alternate data flow, or competing storage structure when an existing mechanism can be extended safely.
6. Do not move, rename, split, merge, or replace files solely to simplify a modification.
7. Do not change API payloads, response formats, database field names, LocalStorage schemas, or external integration contracts unless the change is strictly required and its full impact has been verified.
8. Apply the smallest safe change that solves the requested issue while preserving all existing behavior outside the requested scope.
9. Do not perform unrelated refactoring, cleanup, optimization, dependency replacement, or architectural modernization during a targeted modification.
10. If no safe implementation can be made without an architectural change, stop the conflicting part, document the reason and affected integrations, and propose a compatible alternative instead of changing the structure automatically.

### Mandatory Post-Change Verification

A modification is not complete until its integration with the original structure has been checked using all available methods. At minimum:

- Validate JavaScript syntax and check for `SyntaxError`, `ReferenceError`, `TypeError`, unbalanced brackets, malformed strings, and invalid imports or exports.
- Verify HTML tags, CSS selectors, JavaScript selectors, IDs, classes, and data attributes remain aligned.
- Run the project through a local HTTP server and, when serverless functions are affected, through the appropriate Cloudflare Pages local environment.
- Check the browser Console and Network panels for runtime errors, missing assets, failed requests, incorrect routes, and unexpected responses.
- Test navigation, buttons, forms, cart behavior, translations, RTL/LTR switching, admin controls, CRUD operations, LocalStorage fallback, orders, subscriptions, uploads, and all functionality related to the change.
- Confirm that Cloudflare Functions, Google Sheets payloads, Imgbb uploads, and production paths retain their existing contracts whenever those integrations are affected.
- Compare the resulting behavior with the original behavior and ensure that only the explicitly requested outcome has changed.
- Record which files were changed, what dependencies were reviewed, which tests were executed, their results, and anything that could not be tested.

Never claim complete integration or 100% correctness when the full repository, runtime environment, credentials, external services, or production configuration were not available for actual verification.

> **Binding principle:** Adapt every modification to the original Jazwooden structure. Never adapt the original structure to suit the modification.

---

## 🚀 How to Run the Project Locally

The website features an automatic **LocalStorage fallback**. This means the site works 100% locally out-of-the-box without setting up any backend! Any products you add, orders you make, or settings you change are saved in your browser cache.

### Option A: Direct Local Server (Recommended for quick testing)
1. Install VS Code extension **Live Server** (or run `npx serve .` / `python -m http.server`).
2. Open `index.html` in your browser.
3. Access the Admin Panel at the bottom footer link: `Jazwooden Admin` -> login with **`jazadmin2026`**.

### Option B: Cloudflare Pages Wrangler (Testing Functions locally)
To test the serverless function endpoints locally:
1. Open your terminal in the `jazwooden-web` folder.
2. Run wrangler dev server (uses local V8 node sandbox):
   ```bash
   npx wrangler pages dev . --compatibility-date=2024-01-01
   ```
3. Open `http://localhost:8788` in your browser.

---

## 📊 How to Set Up the Google Sheets Database

You can store all order and subscription entries in a Google Sheet for free, without paying for servers.

1. Create a new empty **Google Sheet**.
2. Go to the top menu: **Extensions (إضافات)** -> **Apps Script (برمجة تطبيقات Google)**.
3. Delete any default code and copy-paste the contents of [google-sheets-script.js](file:///C:/Users/moh/.gemini/antigravity/scratch/jazwooden-web/google-sheets-script.js).
4. Click the **Save** (floppy disk) icon.
5. Click the **Deploy** button (top right) -> select **New deployment**.
6. Set:
   - *Select type:* Click the gear icon and choose **Web app**.
   - *Execute as:* **Me** (your email).
   - *Who has access:* **Anyone** (this is vital, so the Cloudflare API can forward logs).
7. Click **Deploy**.
8. Authorize the script when prompted (you might need to click "Advanced" -> "Go to Untitled project (unsafe)").
9. Copy the **Web App URL** (it ends in `/exec`).
10. Go to your Jazwooden website Admin Dashboard -> **Theme & settings (مظهر الموقع)** and paste the URL in the Google Sheets Webhook field. Click **Save Settings**.

---

## 🖼️ How Image Uploads Work

To store drawings, window sketches, and customizable images that customers upload:
1. Go to [Imgbb.com](https://imgbb.com) and create a free account.
2. Go to [api.imgbb.com](https://api.imgbb.com/) and click **Create API Key**.
3. Copy the API Key.
4. Open the Jazwooden Admin Panel -> **Theme & settings (مظهر الموقع)**.
5. Paste the API Key in the **Imgbb API Key** field and save.
*If no API key is specified, the website falls back to saving images as temporary Base64-encoded strings locally so it stays fully testable.*

---

## 🛠️ Admin Dashboard Access

- **Admin Login Link:** Located at the bottom of the footer on every page.
- **Default passcode:** **`jazadmin2026`**
- **Dashboard Capabilities:**
  - **Products:** Add, edit, delete catalog items, set customizable status (shows/hides the custom phrase input box), set image requirements, mark as Best Seller, and set delivery times.
  - **Categories:** Add and delete categories.
  - **Orders:** View custom design requests and store orders, track status (New, Contacting, In Progress, Completed, Cancelled), and manually sync orders to Google Sheets.
  - **Subscriptions:** View/manage newsletter list.
  - **Content:** Update YouTube video URLs for the homepage gallery, edit "About Us", and manage customer reviews.
  - **Visual Identity/Theme:** Change the global colors (Primary wood brown, Secondary gold accent, Background ivory, Text espresso) live using color pickers.

---

## ☁️ How to Deploy to Cloudflare Pages

Cloudflare Pages offers fast, free static hosting with integrated serverless functions:

### Method A: Wrangler CLI Deploy (Easiest for testing)
1. Log in to your Cloudflare account from terminal:
   ```bash
   npx wrangler login
   ```
2. Deploy the directory:
   ```bash
   npx wrangler pages deploy . --project-name=jazwooden
   ```
3. Cloudflare will automatically deploy your frontend and build the serverless functions inside `/functions`.

### Method B: Git Integration (Recommended for production updates)
1. Push this folder to a GitHub repository.
2. Go to your **Cloudflare Dashboard** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Select your repository.
4. Set build settings:
   - *Framework preset:* None.
   - *Build command:* Leave blank.
   - *Build output directory:* `/` (root directory).
5. Click **Save and Deploy**. Any future pushes to your GitHub repo will automatically update the website live!
