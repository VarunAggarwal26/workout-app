# 🚀 Setup Guide

This guide will help you get the Workout App running locally and deployed online.

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- (Optional) Python 3 or Node.js for local testing
- (Optional) Git for version control

## Local Setup

### Method 1: Direct File Open (Simplest)

1. Navigate to the "Workout App" folder
2. Double-click `index.html`
3. The app will open in your default browser

**Note:** Some features may not work due to CORS restrictions. Use Method 2 or 3 for full functionality.

### Method 2: Python HTTP Server

If you have Python installed:

```bash
# Navigate to the project folder
cd "/home/admin/Workout App"

# Python 3
python3 -m http.server 8000

# Open in browser: http://localhost:8000
```

### Method 3: Node.js HTTP Server

If you have Node.js installed:

```bash
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to project folder
cd "/home/admin/Workout App"

# Start server
http-server -p 8000

# Open in browser: http://localhost:8000
```

### Method 4: VS Code Live Server

1. Open the project in VS Code
2. Install the "Live Server" extension
3. Right-click `index.html`
4. Select "Open with Live Server"

## API Configuration (Optional)

The app works with mock data by default. To access 11,000+ real exercises:

### Step 1: Get Free API Key

1. Visit [RapidAPI ExerciseDB](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb)
2. Click "Sign Up" (free account)
3. Subscribe to the "Basic" plan (free, 100 requests/day)
4. Copy your API key from the dashboard

### Step 2: Configure the App

1. Open `js/api.js` in a text editor
2. Find this line:
   ```javascript
   API_KEY: 'YOUR_RAPIDAPI_KEY_HERE',
   ```
3. Replace with your actual key:
   ```javascript
   API_KEY: 'abc123your-actual-key-here',
   ```
4. Save the file

### Step 3: Test

1. Reload the app in your browser
2. Click on a muscle in the body map
3. Exercises should load from the API

**Troubleshooting:**
- Check browser console (F12) for errors
- Verify API key is correct (no extra spaces)
- Ensure you're subscribed to the free plan
- Check your API usage quota on RapidAPI dashboard

## Online Deployment

### Deploy to Netlify (Recommended - Free)

#### Option A: Drag and Drop (No Git)

1. **Sign up** at [netlify.com](https://netlify.com)
2. After login, look for "Add new site" or "Deploy manually"
3. **Drag and drop** the entire "Workout App" folder
4. Wait 30 seconds for deployment
5. Your app is live! You'll get a URL like: `https://random-name-123.netlify.app`

**To customize the URL:**
- Go to Site Settings → Domain Management
- Click "Edit site name"
- Change to something like: `my-workout-app`
- New URL: `https://my-workout-app.netlify.app`

**To update:**
- Make changes locally
- Drag and drop the folder again
- Changes go live instantly

#### Option B: Git Continuous Deployment

1. **Initialize Git** (if not already):
   ```bash
   cd "/home/admin/Workout App"
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub:**
   - Create a new repository on GitHub
   - Follow GitHub's instructions to push your code

3. **Connect to Netlify:**
   - In Netlify, click "Add new site" → "Import an existing project"
   - Connect your GitHub account
   - Select your repository
   - Click "Deploy site"

4. **Auto-deployment:**
   - Every time you push to GitHub, Netlify automatically deploys
   - No manual uploads needed!

### Deploy to GitHub Pages (Free Alternative)

1. **Push to GitHub** (see above)
2. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from branch "main"
   - Folder: / (root)
   - Click Save
3. Your app will be live at: `https://yourusername.github.io/workout-app`

**Note:** May take 5-10 minutes for first deployment.

### Deploy to Vercel (Another Free Option)

1. Sign up at [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your Git repository
4. Click "Deploy"
5. Live at: `https://your-project.vercel.app`

## Custom Domain (Optional)

### Purchase Domain

1. Buy from [Namecheap](https://namecheap.com), [Google Domains](https://domains.google), or [Cloudflare](https://cloudflare.com)
2. Cost: ~$10-15/year

### Connect to Netlify

1. In Netlify: Site Settings → Domain Management
2. Click "Add custom domain"
3. Enter your domain (e.g., `myworkoutapp.com`)
4. Follow DNS configuration instructions
5. Netlify provides free SSL certificate automatically

**DNS Setup** (on domain registrar):
- Type: `A`
- Name: `@`
- Value: `75.2.60.5` (Netlify's IP)

- Type: `CNAME`
- Name: `www`
- Value: `your-site.netlify.app`

**Wait time:** DNS changes take 1-48 hours to propagate.

## Sharing with Friends

### Share URL
Simply send your deployment URL:
- `https://your-app.netlify.app`
- Works on any device with a web browser

### PWA Installation (Future Enhancement)
To make it "installable" like a mobile app:
1. Add `manifest.json` file
2. Add service worker for offline support
3. Users can "Add to Home Screen" on mobile

## Data Backup

Since data is stored in browser LocalStorage:

### Export Your Data
1. Open the app
2. Go to History tab
3. Click "Export Data"
4. Save JSON file to cloud storage (Google Drive, Dropbox, etc.)

### Import on New Device
1. Open app on new device
2. Go to History tab
3. Click "Import Data"
4. Select your exported JSON file

## Troubleshooting

### App won't load
- **Clear browser cache**: Ctrl+Shift+Delete (Chrome/Edge/Firefox)
- **Try incognito/private mode**
- **Check browser console** (F12) for errors

### Exercises not loading
- Verify API key is configured correctly
- Check internet connection
- Verify RapidAPI subscription is active
- Check API usage quota (100 requests/day on free plan)

### Data disappeared
- Data is tied to browser and domain
- Using different browser/device = new data
- Solution: Export/import data regularly

### Deployment issues (Netlify)
- Check `netlify.toml` is in root folder
- Verify all files uploaded correctly
- Check Netlify deploy logs for errors
- Try manual deploy instead of Git

### CORS errors (local file)
- Don't open `index.html` directly
- Use a local server (Python, Node, or VS Code)

## Performance Tips

### Optimize Images
If you add custom images:
```bash
# Compress images before adding
# Use tinypng.com or similar tools
```

### Clear Old Cache
```javascript
// In browser console
Storage.clearExerciseCache()
```

### Monitor Storage
```javascript
// Check storage usage
App.getStats()
```

## Security Notes

### API Key Security
- Your API key is exposed in client-side code
- This is acceptable for personal use
- For production apps, use a backend proxy

### Data Privacy
- All data stored locally in user's browser
- No data sent to external servers (except API requests)
- Users control their own data

## Next Steps

1. ✅ Get app running locally
2. ✅ Configure API key (optional)
3. ✅ Deploy to Netlify
4. ✅ Share with friends
5. ✅ Set up regular data exports
6. 🚀 Start tracking your workouts!

## Support

If you encounter issues:
1. Check browser console (F12) for error messages
2. Review this guide's Troubleshooting section
3. Verify all files are in correct locations
4. Try clearing browser cache and reloading

## Version Control (Optional)

To track changes with Git:

```bash
cd "/home/admin/Workout App"
git init
git add .
git commit -m "Initial workout app"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/workout-app.git
git branch -M main
git push -u origin main
```

---

**You're all set! Enjoy building your fitness journey! 💪**
