# 🚀 GlobalSMS - Vercel Deployment Guide

## Overview

GlobalSMS is now configured for deployment to Vercel with:
- **Frontend**: Static HTML/CSS/JavaScript served from Vercel
- **Backend**: Serverless API routes running on Vercel Functions
- **Database**: Supabase PostgreSQL (cloud)
- **Email**: Gmail SMTP configured for OTP sending

---

## ✅ What's Ready

All deployment files have been created:

```
vercel.json              - Deployment configuration (routes, builds)
.vercelignore            - Files to exclude from deployment
api/send-otp.js          - Send OTP endpoint
api/verify-otp.js        - Verify OTP endpoint
api/auth/signup.js       - Sign up endpoint
api/auth/login.js        - Login endpoint
api/health.js            - Health check endpoint
supabase-config.js       - Auto-detects production domain
```

---

## 🔑 Deployment Steps

### Step 1: Install Vercel CLI (if o
n local machine)

```bash
npm install -g vercel
```

### Step 2: Link Project to Vercel

```bash
vercel link
```

Answer the prompts:
- **Set up and deploy?** → YES
- **Which scope?** → Your account
- **Link to existing project?** → NO
- **Project name?** → globalsms
- **Directory for code?** → ./

### Step 3: Add Environment Variables

Go to **Vercel Dashboard → Settings → Environment Variables**

Add these variables:

#### Supabase Configuration
```
SUPABASE_URL = https://vqhpfbjooffnkblfckso.supabase.co
SUPABASE_SERVICE_ROLE_KEY = <your-service-role-key>
SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Where to find:**
- Go to [Supabase Dashboard](https://app.supabase.com)
- Select your project → Settings → API → Copy keys

#### Email Configuration
```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = globalventures809@gmail.com
SMTP_PASS = <app-specific-password>
FROM_EMAIL = global virtual numbers <globalventures809@gmail.com>
```

**Gmail Setup:**
1. Enable 2-Factor Authentication
2. Create App Password at [Google Account Security](https://myaccount.google.com/apppasswords)
3. Use generated 16-character password

### Step 4: Deploy to Production

```bash
vercel --prod
```

Vercel will:
- Build your project
- Deploy API routes to serverless functions
- Serve static files globally via CDN
- Provide a live URL (e.g., `https://globalsms.vercel.app`)

---

## 🌐 Deployed Structure

After deployment, your application will be accessible at:

```
https://your-project.vercel.app/               → index.html
https://your-project.vercel.app/api/send-otp   → POST send OTP
https://your-project.vercel.app/api/verify-otp → POST verify OTP
https://your-project.vercel.app/api/auth/signup → POST sign up
https://your-project.vercel.app/api/auth/login  → POST login
https://your-project.vercel.app/api/health      → GET health check
```

---

## 🧪 Testing After Deployment

1. Open your Vercel URL in browser
2. Click "Sign Up Now"
3. Enter email + password
4. Submit → Should see "Account created!"
5. Go to "Login" tab and test login
6. Go to "Send OTP" section and test OTP

---

## 📊 Frontend Automatic Configuration

The `supabase-config.js` file automatically:

```javascript
// In development (localhost)
window.BACKEND_URL = 'http://localhost:54321';

// In production (Vercel)
window.BACKEND_URL = 'https://your-project.vercel.app';
```

**No changes needed!** The frontend detects production automatically.

---

## 🔍 Monitoring & Logs

### View Deployment Logs
```bash
vercel logs
```

### View Function Logs
```bash
vercel logs --follow
```

### Check Environment Variables
```bash
vercel env ls
```

### Redeploy
```bash
git push  # If using Git integration
# OR
vercel --prod
```

---

## 🐛 Troubleshooting

### "Cannot find module" error
- Make sure `api/` directory exists
- Check all API files have correct `.js` extension
- Reinstall dependencies: `npm install`

### Environment variables not found
- Make sure they're added in Vercel dashboard
- Redeploy after adding variables: `vercel --prod`

### Database connection error
- Verify SUPABASE_URL and keys are correct
- Check Supabase project is active
- Test locally first: `vercel dev`

### Email not sending
- Verify Gmail app password is 16 characters
- Check SMTP credentials in Vercel dashboard
- Try sending email manually to test

### Frontend can't reach API
- Check API routes are deployed: `vercel logs`
- Verify `BACKEND_URL` points to correct domain
- Check CORS headers are set (should be in api files)

---

## 🚀 Local Testing Before Deploy

Test locally with Vercel environment:

```bash
# Install Vercel CLI locally
npm install -g vercel

# Run locally
vercel dev

# This runs on http://localhost:3000 with same setup as production
```

---

## 📝 Git Workflow (Recommended)

For automatic deployment on every push:

1. Connect GitHub account to Vercel
2. Import this repository
3. Set environment variables in Vercel
4. Every `git push` automatically deploys!

```bash
# Just commit and push
git add .
git commit -m "Update code"
git push origin main

# Vercel automatically deploys!
```

---

## ✅ Post-Deployment Checklist

- [ ] Environment variables added to Vercel
- [ ] Deployment successful (`vercel --prod`)
- [ ] Website loads at Vercel URL
- [ ] Sign up works
- [ ] Login works
- [ ] OTP sending works
- [ ] Database queries working
- [ ] Email delivery working
- [ ] No console errors

---

## 📞 Support

If you encounter issues:

1. Check Vercel CLI logs: `vercel logs`
2. Check browser console (F12)
3. Verify environment variables are set
4. Test locally first: `vercel dev`
5. Review this guide's troubleshooting section

---

## 🎉 You're Deployed!

Your GlobalSMS application is now live on Vercel with:

✅ Auto-scaling backend
✅ Global CDN for static files
✅ Database in cloud (Supabase)
✅ Email system configured
✅ User authentication
✅ OTP verification
✅ Custom domain support

Enjoy your live application! 🚀
