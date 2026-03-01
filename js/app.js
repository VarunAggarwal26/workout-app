/* ============================================
   Main App Initialization & Navigation
   ============================================ */

const App = {
    currentView: 'home',

    /**
     * Initialize the app
     */
    init() {
        console.log('🏋️ Workout App initializing...');

        // Check browser compatibility
        if (!this.checkCompatibility()) {
            return;
        }

        // Initialize storage
        Storage.init();

        // Initialize modules
        BodyMap.init();
        ExerciseLibrary.init();
        WorkoutGenerator.init();
        WorkoutTracker.init();

        // Setup navigation
        this.setupNavigation();

        // Show welcome message
        this.showWelcome();

        console.log('✅ Workout App ready!');
    },

    /**
     * Check browser compatibility
     */
    checkCompatibility() {
        // Check for required features
        const required = {
            localStorage: Utils.isLocalStorageAvailable(),
            fetch: typeof fetch !== 'undefined',
            Promise: typeof Promise !== 'undefined'
        };

        const missing = Object.keys(required).filter(key => !required[key]);

        if (missing.length > 0) {
            alert(`Your browser is missing required features: ${missing.join(', ')}. Please use a modern browser.`);
            return false;
        }

        return true;
    },

    /**
     * Setup navigation between views
     */
    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');

        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.getAttribute('data-view');
                this.navigateTo(view);
            });
        });
    },

    /**
     * Navigate to a specific view
     */
    navigateTo(viewName) {
        // Update current view
        this.currentView = viewName;

        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show selected view
        const selectedView = document.getElementById(`${viewName}-view`);
        if (selectedView) {
            selectedView.classList.add('active');
        }

        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${viewName}"]`)?.classList.add('active');

        // View-specific initialization
        this.onViewChange(viewName);
    },

    /**
     * Handle view-specific logic
     */
    onViewChange(viewName) {
        switch (viewName) {
            case 'home':
                // Body map is already initialized
                break;

            case 'library':
                // Exercise library is already loaded
                break;

            case 'workouts':
                // Refresh workout list
                WorkoutTracker.loadWorkouts();
                break;

            case 'history':
                // Refresh history
                WorkoutTracker.loadHistory();
                break;
        }
    },

    /**
     * Show welcome message on first visit
     */
    showWelcome() {
        const isFirstVisit = !localStorage.getItem('workout_app_visited');

        if (isFirstVisit) {
            setTimeout(() => {
                Utils.showToast('Welcome to Workout App! Click on a muscle to get started.', 'info');
                localStorage.setItem('workout_app_visited', 'true');
            }, 500);
        }
    },

    /**
     * Get app statistics
     */
    getStats() {
        const stats = Storage.getStats();
        console.log('📊 App Statistics:', stats);
        return stats;
    },

    /**
     * Clear all app data
     */
    clearAllData() {
        if (confirm('Are you sure you want to clear ALL data? This cannot be undone!')) {
            Storage.clear();
            Utils.showToast('All data cleared', 'success');
            location.reload();
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Handle errors globally
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    Utils.showToast('An error occurred. Please refresh the page.', 'error');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

// Export for debugging
window.App = App;

// Add some helpful console messages
console.log(`
╔═══════════════════════════════════════╗
║     💪 WORKOUT APP - v1.0            ║
╠═══════════════════════════════════════╣
║  Available commands:                  ║
║  - App.getStats()                     ║
║  - App.clearAllData()                 ║
║  - Storage.exportData()               ║
╚═══════════════════════════════════════╝
`);
