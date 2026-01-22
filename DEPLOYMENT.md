# Deployment Guide - Ethos Token Scanner

## Quick Deploy to Vercel (2 minutes)

### Method 1: GitHub Integration (Easiest)

1. **Go to Vercel**
   - Visit [https://vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project**
   - Click "New Project"
   - Select repository: `dender10/AIQUIZ`
   - Choose branch: `claude/ethos-token-scanner-XRK54`

3. **Configure Build**
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `.next` (auto-filled)

4. **Add Environment Variable**
   - Click "Environment Variables"
   - Add:
     ```
     Name: INFURA_API_KEY
     Value: cdf6cd9e3e404759acf5baab344b07c3
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait ~2 minutes
   - Your app will be live at `https://your-project.vercel.app`

### Method 2: Vercel CLI

From your local machine:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd /path/to/AIQUIZ
vercel --prod

# When prompted, add environment variable:
INFURA_API_KEY=cdf6cd9e3e404759acf5baab344b07c3
```

## Post-Deployment

Once deployed, you'll get a URL like:
```
https://ethos-token-scanner.vercel.app
```

Test it with these tokens:
- USDC: `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48`
- USDT: `0xdAC17F958D2ee523a2206206994597C13D831ec7`
- PEPE: `0x6982508145454Ce325dDbE47a25d4ec3d2311933`

## Troubleshooting

### Build Fails
- Check that environment variable `INFURA_API_KEY` is set
- Ensure branch `claude/ethos-token-scanner-XRK54` is selected

### API Errors
- Verify Infura API key is correct
- Check Vercel function logs in the dashboard

### Slow Scanning
- This is normal for popular tokens (10-30 seconds)
- Vercel serverless functions have 10-second default timeout
- For production, consider increasing timeout in `vercel.json`

## Custom Domain (Optional)

In Vercel dashboard:
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions

---

**Ready to demo your hackathon project!** 🎉
