# Deployment Guide

## 1. Push to GitHub
Initialize a git repository if you haven't (already done by `create-next-app`):
```bash
git add .
git commit -m "Initial commit"
git branch -M main
# Add your remote
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

## 2. Deploy on Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **Add New...** > **Project**.
3.  Import your `portfolio` repository.
4.  **Framework Preset**: Next.js (Default).
5.  **Build Command**: `next build` (Default).
6.  **Install Command**: `npm install` (Default).
7.  Click **Deploy**.

## 3. Post-Deployment
- Configure Custom Domain (e.g., `mayank.dev`).
- Enable Analytics (optional).
