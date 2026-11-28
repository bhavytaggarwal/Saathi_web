# Saathi Web (`in.getsaathi.app`)

Official product site, interactive simulator, OEM setup wizard, privacy X-ray, and Google Play Console Privacy Policy for **Saathi**.

- **Live Site:** `https://bhavytaggarwal.github.io/Saathi_web/`
- **Privacy Policy (Google Play Console URL):** `https://bhavytaggarwal.github.io/Saathi_web/privacy.html`

## Local Development

```bash
npm install
npm run dev
```

## Connect Your Own Free Firebase Project (Spark Plan — ₹0)

The site works out of the box in static fallback mode with zero errors. To enable live Google Sign-In, Community Guide Requests, Upvotes, Tester Signups, and Admin Metrics (`bhavytaggarwal@gmail.com`):

1. Create a free **Spark Plan** project at [console.firebase.google.com](https://console.firebase.google.com/) (no billing card required).
2. Add a **Web App** (`</>`) and paste the `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, and `appId` values into `firebase-config.json` (leave `firestoreDatabaseId` as `""` to use the free `(default)` database).
3. In Firebase Console → **Authentication → Sign-in method**, enable **Google**.
4. In Firebase Console → **Authentication → Settings → Authorized domains**, add `bhavytaggarwal.github.io`.
5. In Firebase Console → **Firestore Database**, create the `(default)` database (e.g., `asia-south1`), then paste the contents of `firestore.rules` into the **Rules** tab and publish.

## GitHub Pages Deployment

In GitHub → **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Every push to `main` builds `dist/` (with `base: '/Saathi_web/'`, including `dist/privacy.html`) and deploys automatically.

## Google Cloud Run Deployment (Optional)

A lightweight multi-stage `Dockerfile` (`nginx:1.27-alpine`, ~25 MB image) is included and builds with `VITE_BASE_PATH=/` automatically. Deploy with scale-to-zero and a strict instance cap to stay inside the Always Free tier:

```bash
gcloud run deploy saathi-web \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --min-instances 0 \
  --max-instances 2 \
  --memory 128Mi \
  --cpu 1
```

After deploying, add the generated `*.run.app` hostname under **Firebase Console → Authentication → Settings → Authorized domains** so Google Sign-In works on the Cloud Run URL too.
