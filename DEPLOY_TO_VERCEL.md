# How to Host TPKGM on Vercel

Hosting this fully static Next.js project on Vercel is incredibly simple and completely free. Vercel automatically detects Next.js applications and configures the optimal build settings for you.

## Prerequisites
1. A [GitHub](https://github.com/) account (or GitLab/Bitbucket).
2. A [Vercel](https://vercel.com/) account (you can sign up using your GitHub account).
3. Ensure all your code is pushed to a repository on GitHub.

## Step-by-Step Deployment Guide

### 1. Push Your Code to GitHub
If you haven't already pushed this project to GitHub, open your terminal in the project directory and run:
```bash
git init
git add .
git commit -m "Initial commit for static corporate site"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

### 2. Import Project to Vercel
1. Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click the **"Add New..."** button in the top right corner and select **"Project"**.
3. Under the "Import Git Repository" section, find your repository and click **"Import"**.

### 3. Configure the Project
Vercel will detect that this is a Next.js project. You do not need to change the Framework Preset, Build Command, or Output Directory.

**CRITICAL STEP: Environment Variables**
Since we are using EmailJS for the contact form, you must add your environment variables during this step so the contact form works in production.

Click the dropdown for **Environment Variables** and add the following keys and values (copy them from your `.env.local` file):

| Name | Value |
|---|---|
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | `service_tkrdk46` |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | `template_ff28zes` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | `Y8MK-UTE4jRvQEGgA` |

*(Note: Verify these values match the ones you currently have in your code).*

### 4. Deploy
Click the **"Deploy"** button.

Vercel will now install dependencies, run the `npm run build` command, and deploy the static output. Because this site is fully static (with no CMS database), it will build very quickly and run exceptionally fast on Vercel's global CDN.

### 5. Custom Domain (Optional)
Once deployed, Vercel gives you a free `.vercel.app` domain. If you want to use a custom domain (like `tpkatruwar.com`):
1. Go to your project settings in Vercel.
2. Navigate to **Domains**.
3. Add your custom domain and follow the instructions to configure your DNS settings (usually adding an A record or CNAME record).

## Maintenance & Updates
Whenever you need to change content, simply modify the `src/lib/siteContent.ts` file or replace an image in `public/images/`. 
Push the changes to your GitHub `main` branch, and Vercel will **automatically trigger a new deployment** in the background.
