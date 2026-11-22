# 🌐 Sana Javed Portfolio — Production Deployment Guide

This guide provides step-by-step instructions for deploying your React.js and Express.js portfolio to **Vercel** with zero downtime and full serverless backend functionality.

---

## 📋 Prerequisites

Before starting deployment, ensure you have:
1. A **GitHub account** with access to your repository: `portfolio-react-express-api`.
2. A **Vercel account** (sign up for free at [vercel.com](https://vercel.com) using your GitHub account).
3. A **Gmail account** with 2-Step Verification enabled to generate a Google App Password (for the contact form).

---

## 🛠 Option A: Deploy via Vercel Web Dashboard (Recommended)

This is the easiest, most reliable, and standard method for deploying Vite + Express applications.

### Step 1: Commit and Push Changes to GitHub
Open Windows CMD or PowerShell in your project folder:

```cmd
cd /d "d:\Sana Ch\Shared Folder\MY STUDY FOLDERS\VS program Folders\WEBSITE\Projects\portfolio-v4-react"
git status
git add .
git commit -m "feat: complete Phase 7 production launch readiness, SEO, and security"
git push origin main
```

### Step 2: Import Project in Vercel
1. Go to [https://vercel.com/dashboard](https://vercel.com/dashboard).
2. Click the **"Add New..."** button and select **"Project"**.
3. Under **Import Git Repository**, find `portfolio-react-express-api` and click **"Import"**.

### Step 3: Configure Project Settings
In the Vercel project configuration screen:
* **Framework Preset:** `Vite` (Vercel automatically detects this).
* **Root Directory:** `./` (Leave as default).
* **Build Command:** `npm run build` (or leave default).
* **Output Directory:** `dist` (or leave default).
* **Install Command:** `npm install` (or leave default).

### Step 4: Add Environment Variables in Vercel
Before clicking Deploy, expand the **"Environment Variables"** section and add the following 5 variables:

| Variable Name | Example / Recommended Value | Description |
| :--- | :--- | :--- |
| `EMAIL_SERVICE` | `gmail` | SMTP mail service provider |
| `EMAIL_USER` | `your-email@gmail.com` | Your sending Gmail address |
| `EMAIL_PASS` | `abcd efgh ijkl mnop` | Your 16-character Google App Password (NOT your normal password) |
| `CONTACT_RECEIVER` | `your-email@gmail.com` | The inbox where visitor messages will be delivered |
| `VITE_SITE_URL` | `https://your-domain.vercel.app` | Production URL (used for canonical SEO meta tags) |

> 🔒 **Security Notice:** Never check `EMAIL_PASS` into Git. Vercel securely encrypts environment variables on their servers.

### Step 5: Deploy
Click **"Deploy"**.  
Vercel will install dependencies, build the Vite frontend, package the serverless Express backend, and assign you a live `.vercel.app` URL in under 2 minutes.

---

## 💻 Option B: Deploy via Vercel CLI (For Terminal Users)

If you prefer using the command line:

### Step 1: Install Vercel CLI Globally (Windows CMD)
```cmd
npm install -g vercel
```

### Step 2: Log In to Vercel
```cmd
vercel login
```
*(Select "Continue with GitHub" or your email in your browser).*

### Step 3: Link and Deploy
Navigate to your project root and run:
```cmd
cd /d "d:\Sana Ch\Shared Folder\MY STUDY FOLDERS\VS program Folders\WEBSITE\Projects\portfolio-v4-react"
vercel
```

Follow the interactive prompts:
* Set up and deploy? **Y**
* Which scope? **(Select your account)**
* Link to existing project? **N**
* Project name? **portfolio-react-express-api**
* Directory located? **./**
* Want to modify settings? **N**

### Step 4: Add Production Environment Variables via CLI
```cmd
vercel env add EMAIL_SERVICE production
vercel env add EMAIL_USER production
vercel env add EMAIL_PASS production
vercel env add CONTACT_RECEIVER production
vercel env add VITE_SITE_URL production
```
*(Enter the values when prompted for each variable).*

### Step 5: Deploy to Production
```cmd
vercel --prod
```

---

## 🔍 Post-Deployment Verification Checklist

Once your site is live, perform this 5-minute sanity check:

1. **Direct Route Access (SPA Refresh Test):**
   * Visit `https://your-domain.vercel.app/projects`
   * Refresh the browser (F5).
   * Verify it loads the projects page cleanly and does **not** return a 404 error (handled by `vercel.json` rewrites).
2. **Project Detail Slug Test:**
   * Click any project, or visit `https://your-domain.vercel.app/projects/medsync` directly.
   * Verify all highlights, tags, and repo links load properly.
3. **Contact Form Submission:**
   * Navigate to `/contact`.
   * Submit a friendly test message with your own email.
   * Confirm the in-form success modal appears.
   * Check your Gmail inbox for the incoming email notification.
4. **Download CV Button:**
   * Go to `/about` or the hero section.
   * Click **"Download Full CV"**.
   * Confirm `Sana-Javed-CV.pdf` opens cleanly in a new tab.
5. **Theme Switcher:**
   * Toggle between Dark Mode and Light Mode.
   * Refresh the page to confirm your preference is remembered.

---

## 🛠 Troubleshooting Guide

| Issue | Root Cause | Solution |
| :--- | :--- | :--- |
| **Direct URL refresh returns 404** | Static host attempting to find `.html` file matching route path | Ensure `vercel.json` contains `"src": "/.*", "dest": "/index.html"`. Already configured! |
| **Contact form says "Contact service is temporarily unavailable" (HTTP 503)** | `EMAIL_USER` or `EMAIL_PASS` missing in Vercel Environment Variables | Go to Vercel Project Settings > Environment Variables, add the keys, and click **Redeploy** on the latest deployment. |
| **Contact form says "Failed to send email" (HTTP 500)** | Invalid Gmail App Password or 2-Step Verification revoked | Regenerate a fresh 16-character App Password in Google Account Settings and update `EMAIL_PASS` in Vercel. |
| **Contact form says "Too many requests" (HTTP 429)** | Rate limiting triggered (> 5 submissions in 10 minutes) | Wait 10 minutes or test from a different network/device. |
| **Styling looks broken or unstyled on first load** | Cached old CSS or browser cache issue | Perform a hard refresh (`Ctrl + Shift + R` on Windows). |

---

## 🌐 Custom Domain Setup (Optional)

To connect your custom domain (e.g. `sanajaved.dev` or `sanajaved.com`):
1. In your Vercel Dashboard, select your project.
2. Go to **Settings > Domains**.
3. Enter your domain name and click **Add**.
4. Vercel will display the required DNS records:
   * **A Record:** `@` pointing to `76.76.21.21`
   * **CNAME Record:** `www` pointing to `cname.vercel-dns.com`
5. Log into your domain registrar (Namecheap, GoDaddy, Cloudflare, etc.) and add these records.
6. Vercel will automatically provision a free SSL certificate within a few minutes.
