/* ============================================
   Storage Manager (LocalStorage Wrapper)
   ============================================ */

const Storage = {
    // Storage keys
    KEYS: {
        EXERCISE_CACHE: 'exercise_cache_v3',
        WORKOUTS: 'workouts',
        WORKOUT_HISTORY: 'workout_history',
        USER_PREFERENCES: 'user_preferences'
    },

    /**
     * Initialize storage with default values
     */
    init() {
        if (!Utils.isLocalStorageAvailable()) {
            console.error('LocalStorage is not available');
            Utils.showToast('Storage not available. Data will not be saved.', 'error');
            return false;
        }

        // Initialize default structures if they don't exist
        if (!this.get(this.KEYS.WORKOUTS)) {
            this.set(this.KEYS.WORKOUTS, []);
        }
        if (!this.get(this.KEYS.WORKOUT_HISTORY)) {
            this.set(this.KEYS.WORKOUT_HISTORY, []);
        }
        if (!this.get(this.KEYS.USER_PREFERENCES)) {
            this.set(this.KEYS.USER_PREFERENCES, {
                theme: 'light',
                units: 'lbs',
                defaultView: 'front'
            });
        }
        if (!this.get(this.KEYS.EXERCISE_CACHE)) {
            this.set(this.KEYS.EXERCISE_CACHE, {});
        }

        return true;
    },

    /**
     * Get item from storage
     */
    get(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error reading ${key} from storage:`, error);
            return null;
        }
    },

    /**
     * Set item in storage
     */
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error writing ${key} to storage:`, error);
            if (error.name === 'QuotaExceededError') {
                Utils.showToast('Storage quota exceeded. Please clear some data.', 'error');
            }
            return false;
        }
    },

    /**
     * Remove item from storage
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from storage:`, error);
            return false;
        }
    },

    /**
     * Clear all storage
     */
    clear() {
        try {
            localStorage.clear();
            this.init();
            return true;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    },

    /* ==================== Workouts ==================== */

    /**
     * Save a workout
     */
    saveWorkout(workout) {
        const workouts = this.get(this.KEYS.WORKOUTS) || [];

        // Check if workout already exists (update)
        const existingIndex = workouts.findIndex(w => w.id === workout.id);
        if (existingIndex !== -1) {
            workouts[existingIndex] = workout;
        } else {
            // Add new workout
            workout.id = workout.id || Utils.generateId();
            workout.created = workout.created || new Date().toISOString();
            workouts.push(workout);
        }

        return this.set(this.KEYS.WORKOUTS, workouts);
    },

    /**
     * Get all workouts
     */
    getWorkouts() {
        return this.get(this.KEYS.WORKOUTS) || [];
    },

    /**
     * Get workout by ID
     */
    getWorkout(id) {
        const workouts = this.getWorkouts();
        return workouts.find(w => w.id === id);
    },

    /**
     * Delete workout
     */
    deleteWorkout(id) {
        const workouts = this.getWorkouts();
        const filtered = workouts.filter(w => w.id !== id);
        return this.set(this.KEYS.WORKOUTS, filtered);
    },

    /* ==================== Workout History ==================== */

    /**
     * Save workout session to history
     */
    saveWorkoutHistory(session) {
        const history = this.get(this.KEYS.WORKOUT_HISTORY) || [];

        session.id = session.id || Utils.generateId();
        session.date = session.date || new Date().toISOString();

        history.unshift(session); // Add to beginning

        return this.set(this.KEYS.WORKOUT_HISTORY, history);
    },

    /**
     * Get workout history
     */
    getWorkoutHistory(limit = null) {
        const history = this.get(this.KEYS.WORKOUT_HISTORY) || [];
        return limit ? history.slice(0, limit) : history;
    },

    /**
     * Delete workout history entry
     */
    deleteHistoryEntry(id) {
        const history = this.getWorkoutHistory();
        const filtered = history.filter(h => h.id !== id);
        return this.set(this.KEYS.WORKOUT_HISTORY, filtered);
    },

    /* ==================== Exercise Cache ==================== */

    /**
     * Cache exercises for a muscle group
     */
    cacheExercises(muscle, exercises) {
        const cache = this.get(this.KEYS.EXERCISE_CACHE) || {};

        cache[muscle] = {
            exercises,
            timestamp: new Date().toISOString()
        };

        return this.set(this.KEYS.EXERCISE_CACHE, cache);
    },

    /**
     * Get cached exercises for a muscle group
     */
    getCachedExercises(muscle) {
        const cache = this.get(this.KEYS.EXERCISE_CACHE) || {};
        const muscleCache = cache[muscle];

        if (!muscleCache) {
            return null;
        }

        // Check if cache is expired (7 days)
        const cacheDate = new Date(muscleCache.timestamp);
        const now = new Date();
        const daysDiff = (now - cacheDate) / (1000 * 60 * 60 * 24);

        if (daysDiff > 7) {
            // Cache expired
            delete cache[muscle];
            this.set(this.KEYS.EXERCISE_CACHE, cache);
            return null;
        }

        return muscleCache.exercises;
    },

    /**
     * Clear exercise cache
     */
    clearExerciseCache() {
        return this.set(this.KEYS.EXERCISE_CACHE, {});
    },

    /* ==================== User Preferences ==================== */

    /**
     * Get user preferences
     */
    getPreferences() {
        return this.get(this.KEYS.USER_PREFERENCES) || {
            theme: 'light',
            units: 'lbs',
            defaultView: 'front'
        };
    },

    /**
     * Update user preferences
     */
    updatePreferences(prefs) {
        const current = this.getPreferences();
        const updated = { ...current, ...prefs };
        return this.set(this.KEYS.USER_PREFERENCES, updated);
    },

    /* ==================== Data Export/Import ==================== */

    /**
     * Export all data
     */
    exportData() {
        return {
            version: '1.0',
            exportDate: new Date().toISOString(),
            workouts: this.getWorkouts(),
            history: this.getWorkoutHistory(),
            preferences: this.getPreferences()
        };
    },

    /**
     * Import data
     */
    importData(data) {
        try {
            if (!data.version) {
                throw new Error('Invalid data format');
            }

            if (data.workouts) {
                this.set(this.KEYS.WORKOUTS, data.workouts);
            }
            if (data.history) {
                this.set(this.KEYS.WORKOUT_HISTORY, data.history);
            }
            if (data.preferences) {
                this.set(this.KEYS.USER_PREFERENCES, data.preferences);
            }

            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    },

    /**
     * Get storage usage statistics
     */
    getStats() {
        return {
            totalSize: Utils.getLocalStorageSize(),
            workouts: this.getWorkouts().length,
            historyEntries: this.getWorkoutHistory().length,
            cachedMuscles: Object.keys(this.get(this.KEYS.EXERCISE_CACHE) || {}).length
        };
    }
};

// Initialize storage on load
document.addEventListener('DOMContentLoaded', () => {
    Storage.init();
});

// Export for use in other modules
window.Storage = Storage;
