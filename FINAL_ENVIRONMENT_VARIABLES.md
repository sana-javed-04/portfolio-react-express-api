# 🔐 Sana Javed Portfolio — Final Environment Variables Reference

This document provides the definitive guide for managing environment variables across both **Local Development** and **Vercel Production Deployment**.

---

## 📌 Master Environment Variables Matrix

| Variable Name | Required Environment | Purpose | Example Value | Sensitive? |
| :--- | :--- | :--- | :--- | :--- |
| `EMAIL_SERVICE` | Production & Local Server | Mail transport provider | `gmail` | No |
| `EMAIL_USER` | Production & Local Server | Authenticated Gmail address used to send emails | `sanajaved0411@gmail.com` | **YES** |
| `EMAIL_PASS` | Production & Local Server | Google 16-character App Password | `abcd efgh ijkl mnop` | **HIGHLY SENSITIVE** |
| `CONTACT_RECEIVER` | Production & Local Server | Inbox where contact inquiries are forwarded | `sanajaved0411@gmail.com` | **YES** |
| `PORT` | Local Server Only | Local Express backend port (Default: 5000) | `5000` | No |
| `VITE_SITE_URL` | Production & Local Client | Canonical root URL used by dynamic SEO meta tags | `https://sanajaved-phi.vercel.app` | No |

---

## 🔑 How to Generate a Google App Password (Step-by-Step)

Because Gmail blocks sign-ins from third-party scripts using your primary password, Google requires an **App Password** for automated nodemailer sending.

1. **Enable 2-Step Verification:**
   * Go to your [Google Account Management](https://myaccount.google.com/).
   * In the left sidebar, click **Security**.
   * Under *"How you sign in to Google"*, verify that **2-Step Verification** is turned **ON**. (If not, enable it first).
2. **Access App Passwords:**
   * In the top search bar inside Google Account Settings, type: `App passwords` and click on it.
   * Or directly visit: [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. **Generate Password:**
   * Enter an app name (e.g. `Portfolio Contact Form`).
   * Click **Create**.
4. **Copy the 16-Character Code:**
   * Google will display a 16-character code (e.g., `abcd efgh ijkl mnop`).
   * Copy this code immediately.
   * Paste this code as your `EMAIL_PASS`.

---

## 💻 Local Development Setup

In local development, the repository uses two separate `.env` files (both strictly ignored by Git):

### 1. Root `.env` (Client Frontend)
Create a `.env` file in the project root:
```env
# Client-side variables (must start with VITE_)
VITE_SITE_URL=http://localhost:5173
```

### 2. `server/.env` (Backend API)
Create a `.env` file inside the `server/` directory:
```env
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your-actual-email@gmail.com
EMAIL_PASS=your-16-character-app-password
CONTACT_RECEIVER=your-actual-email@gmail.com
```

---

## ☁️ Vercel Production Configuration

When deploying on Vercel, `.env` files are **not uploaded** because they are in `.gitignore`. Instead, configure them in the Vercel Dashboard:

1. Open your project on [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **Settings** (top navigation tab).
3. Select **Environment Variables** in the left sidebar.
4. Add the following keys for **Production, Preview, and Development**:

```text
EMAIL_SERVICE     = gmail
EMAIL_USER        = your-email@gmail.com
EMAIL_PASS        = abcd efgh ijkl mnop
CONTACT_RECEIVER  = your-email@gmail.com
VITE_SITE_URL     = https://your-portfolio.vercel.app
```

5. Click **Save**.
6. **Important:** Any time you modify or add environment variables on Vercel, you must trigger a **Redeploy** on your latest deployment for the new variables to take effect!

---

## 🛡 Security Rules & Best Practices

1. **Never Commit Secrets:**
   * Ensure `server/.env` and `.env` are listed in `.gitignore`. (Already verified).
   * Never commit App Passwords to GitHub or public forums.
2. **Revocation & Rotation:**
   * If an App Password is ever accidentally committed or exposed, go immediately to [Google App Passwords](https://myaccount.google.com/apppasswords), click the trash can icon to delete the compromised key, and generate a new one.
3. **No Hardcoded Values in Code:**
   * Notice that `server/routes/contact.js` only accesses `process.env.EMAIL_USER` and `process.env.EMAIL_PASS`. If these are absent, it returns a 503 error rather than failing silently or leaking credentials.
