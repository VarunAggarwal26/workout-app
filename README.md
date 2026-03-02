# 💪 Workout App

A web-based workout application with an interactive body map, exercise library, workout generator, and progress tracking. Similar to musclewiki.com but with personalized workout creation and tracking features.

## Features

✅ **Interactive Body Map** - Click on muscles to discover targeted exercises
✅ **Exercise Library** - Browse and search 11,000+ exercises with video demonstrations
✅ **Workout Generator** - Create personalized workout plans automatically
✅ **Workout Tracking** - Save routines and track progress over time
✅ **Offline Support** - Works without an internet connection using cached data
✅ **Data Export/Import** - Backup and restore your workout data

## Quick Start

### 1. Run with Docker (Recommended)

**Prerequisites:** Docker and Docker Compose installed.

```bash
# Start the app (builds image on first run)
docker compose up --build

# Start without rebuilding (uses volume mount for live file changes)
docker compose up

# Stop the app
docker compose down
```

The app will be available at `http://localhost:8000`.

> **Note:** If Docker requires `sudo` on your system, prefix the commands with `sudo` (e.g. `sudo docker compose up`).
> To remove the need for `sudo`, add your user to the docker group:
> `sudo usermod -aG docker $USER` then log out and back in.

### 2. Open Locally (No Docker)

Simply open `index.html` in your web browser directly. No installation or build process required.

**Recommended Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 3. Configure API (Optional)

The app works out of the box with mock data. For access to the full 11,000+ exercise database:

1. Get a free API key from [RapidAPI - ExerciseDB](https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb)
2. Open `js/api.js`
3. Replace `YOUR_RAPIDAPI_KEY_HERE` with your actual API key

```javascript
API_KEY: 'your-actual-api-key-here'
```

**Note:** The free tier allows 100 requests/day, which is plenty for personal use.

## Usage Guide

### Home (Body Map)

1. **Select a muscle group** by clicking on the interactive body diagram
2. **Toggle between front/back views** to access different muscle groups
3. **Browse exercises** that target the selected muscle
4. Click on any exercise to see detailed instructions and video demonstrations

### Library

1. **Search exercises** by name using the search bar
2. **Filter by muscle group** or equipment type
3. Click on any exercise card to view details
4. Use the "Add to Workout" button to include exercises in your custom workouts

### My Workouts

1. Click **"Create New Workout"** to start building
2. **Option A - Manual:** Add exercises one by one from the library
3. **Option B - Auto-generate:**
   - Select workout type (Full Body, Upper Body, Lower Body)
   - Choose your goal (Strength, Hypertrophy, Endurance)
   - Click "Generate Workout"
4. Adjust sets and reps for each exercise
5. Save your workout with a descriptive name
6. Click **"Start"** to begin tracking your workout session

### History

1. View all completed workout sessions
2. Export your data as JSON for backup
3. Import previously exported data to restore

## Deployment

### Deploy to Netlify (Free Hosting)

1. **Create account** at [netlify.com](https://netlify.com)
2. **Deploy:**
   - Drag and drop the entire "Workout App" folder onto Netlify dashboard
   - OR connect your GitHub repository
3. **Share:** Your app will be live at `https://your-app-name.netlify.app`

**To update:** Simply drag and drop the folder again with your changes.

### Custom Domain (Optional)

1. Purchase a domain from [Namecheap](https://namecheap.com) (~$10/year)
2. In Netlify dashboard, go to Domain Settings
3. Add your custom domain and follow DNS configuration instructions

## Data Storage

All data is stored locally in your browser using LocalStorage:

- **Workouts** - Your saved workout routines
- **History** - Completed workout sessions with dates and performance data
- **Exercise Cache** - Downloaded exercises (refreshed every 7 days)
- **Preferences** - App settings

**Storage Capacity:** ~5MB (sufficient for hundreds of workouts)

### Backup Your Data

Always export your data regularly:
1. Go to **History** tab
2. Click **"Export Data"**
3. Save the JSON file to a safe location

## Technology Stack

- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **API:** [ExerciseDB](https://exercisedb.p.rapidapi.com/) via RapidAPI
- **Storage:** Browser LocalStorage
- **Local server:** Docker + nginx:alpine
- **Hosting:** Netlify (recommended)

## Project Structure

```
Workout App/
├── index.html              # Main app entry point
├── Dockerfile              # nginx:alpine image for serving static files
├── docker-compose.yml      # Compose config — maps host:8000 -> container:80
├── .dockerignore           # Files excluded from the Docker build context
├── css/
│   ├── styles.css          # Global styles & layout
│   ├── components.css      # Reusable UI components
│   └── body-map.css        # Body map specific styles
├── js/
│   ├── app.js              # App initialization & navigation
│   ├── api.js              # ExerciseDB API integration
│   ├── body-map.js         # Interactive muscle selection
│   ├── exercise-library.js # Exercise browsing & search
│   ├── workout-generator.js# Workout creation algorithm
│   ├── workout-tracker.js  # Save/track workouts
│   ├── storage.js          # LocalStorage wrapper
│   └── utils.js            # Helper functions
└── README.md               # This file
```

## Browser Console Commands

Open browser console (F12) and try these commands:

```javascript
// View app statistics
App.getStats()

// Export data programmatically
Storage.exportData()

// View all saved workouts
Storage.getWorkouts()

// Clear all data (use with caution!)
App.clearAllData()
```

## Troubleshooting

### Exercises not loading?
- Check if you've configured the API key in `js/api.js`
- Verify your internet connection
- Check browser console (F12) for errors

### Data not saving?
- Ensure LocalStorage is enabled in your browser
- Check if you've exceeded storage quota (run `App.getStats()` to check)
- Try clearing old data or exporting and importing fresh

### Modal not closing?
- Click the X button in the top-right corner
- Click outside the modal on the darkened background
- Press ESC key (if implemented)

## Future Enhancements

Possible features to add:

- 📊 Progress tracking charts (weight × reps over time)
- 📸 Progress photos with date stamps
- 🎯 Goal setting and achievements
- 👥 Social sharing (export workouts as images)
- ⏱️ Rest timer with notifications
- 🔄 Progressive overload recommendations
- 📱 Progressive Web App (installable on mobile)
- 🌙 Dark mode theme

## Contributing

This is a personal project, but feel free to:
- Fork and customize for your own use
- Suggest features or report bugs
- Share improvements

## License

Free to use for personal projects. Not for commercial redistribution.

## Credits

- Exercise data provided by [ExerciseDB](https://github.com/ExerciseDB/exercisedb-api)
- Built with ❤️ and assistance from Claude (Anthropic)

---

**Enjoy your workouts! 💪**

For questions or issues, check the browser console or review the code comments.
