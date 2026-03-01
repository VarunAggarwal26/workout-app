/* ============================================
   ExerciseDB API Integration
   ============================================ */

const API = {
    // API configuration
    BASE_URL: 'https://exercisedb.p.rapidapi.com',
    API_KEY: 'YOUR_RAPIDAPI_KEY_HERE', // Users need to get their own free key from RapidAPI

    // API endpoints
    ENDPOINTS: {
        ALL_EXERCISES: '/exercises',
        BY_BODY_PART: '/exercises/bodyPart',
        BY_TARGET: '/exercises/target',
        BY_EQUIPMENT: '/exercises/equipment'
    },

    // Muscle mapping (ExerciseDB uses "target" muscle names)
    MUSCLE_MAP: {
        'chest': ['pectorals'],
        'back': ['lats', 'traps', 'spine'],
        'shoulders': ['delts'],
        'biceps': ['biceps'],
        'triceps': ['triceps'],
        'forearms': ['forearms'],
        'abs': ['abs'],
        'quads': ['quads'],
        'hamstrings': ['hamstrings', 'glutes'],
        'glutes': ['glutes'],
        'calves': ['calves']
    },

    /**
     * Check if API is configured
     */
    isConfigured() {
        return this.API_KEY && this.API_KEY !== 'YOUR_RAPIDAPI_KEY_HERE';
    },

    /**
     * Make API request
     */
    async request(endpoint, params = {}) {
        if (!this.isConfigured()) {
            console.warn('API key not configured, using mock data');
            return this.getMockData();
        }

        try {
            const url = new URL(`${this.BASE_URL}${endpoint}`);
            Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'X-RapidAPI-Key': this.API_KEY,
                    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com'
                }
            });

            if (!response.ok) {
                throw new Error(`API request failed: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request error:', error);
            throw error;
        }
    },

    /**
     * Get exercises by muscle group
     */
    async getExercisesByMuscle(muscle) {
        // Check cache first
        const cached = Storage.getCachedExercises(muscle);
        if (cached) {
            console.log(`Using cached exercises for ${muscle}`);
            return cached;
        }

        try {
            // If no API key, use mock data
            if (!this.isConfigured()) {
                const mockExercises = this.getMockData();
                const filtered = this.filterByMuscle(mockExercises, muscle);
                Storage.cacheExercises(muscle, filtered);
                return filtered;
            }

            // Fetch from API
            const targets = this.MUSCLE_MAP[muscle] || [muscle];
            let exercises = [];

            for (const target of targets) {
                const result = await this.request(`${this.ENDPOINTS.BY_TARGET}/${target}`);
                exercises = exercises.concat(result);
            }

            // Remove duplicates
            exercises = this.removeDuplicates(exercises);

            // Cache the results
            Storage.cacheExercises(muscle, exercises);

            return exercises;
        } catch (error) {
            console.error(`Error fetching exercises for ${muscle}:`, error);
            // Return mock data as fallback
            const mockExercises = this.getMockData();
            return this.filterByMuscle(mockExercises, muscle);
        }
    },

    /**
     * Search exercises by name
     */
    async searchExercises(query) {
        try {
            // For simplicity, we'll fetch all cached exercises and filter
            const allExercises = await this.getAllCachedExercises();
            const lowercaseQuery = query.toLowerCase();

            return allExercises.filter(ex =>
                ex.name.toLowerCase().includes(lowercaseQuery) ||
                ex.target.toLowerCase().includes(lowercaseQuery) ||
                ex.equipment.toLowerCase().includes(lowercaseQuery)
            );
        } catch (error) {
            console.error('Error searching exercises:', error);
            return [];
        }
    },

    /**
     * Get all cached exercises
     */
    async getAllCachedExercises() {
        const muscles = Object.keys(this.MUSCLE_MAP);
        let allExercises = [];

        for (const muscle of muscles) {
            const exercises = await this.getExercisesByMuscle(muscle);
            allExercises = allExercises.concat(exercises);
        }

        return this.removeDuplicates(allExercises);
    },

    /**
     * Filter exercises by muscle
     */
    filterByMuscle(exercises, muscle) {
        const targets = this.MUSCLE_MAP[muscle] || [muscle];
        return exercises.filter(ex => targets.includes(ex.target));
    },

    /**
     * Remove duplicate exercises
     */
    removeDuplicates(exercises) {
        const seen = new Set();
        return exercises.filter(ex => {
            if (seen.has(ex.id)) {
                return false;
            }
            seen.add(ex.id);
            return true;
        });
    },

    /**
     * Mock data for development/demo (when API key not configured)
     * Using real exercise GIF URLs from ExerciseDB public CDN
     */
    getMockData() {
        return [
            // Chest exercises
            { id: '0025', name: 'barbell bench press', target: 'pectorals', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/vRQhcvDdNFN3s4' },
            { id: '0303', name: 'dumbbell fly', target: 'pectorals', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/e3hxHLj6hK6q9v' },
            { id: '0662', name: 'push up', target: 'pectorals', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/kCLjxUHKWZbpf0' },
            { id: '0160', name: 'cable crossover', target: 'pectorals', equipment: 'cable', gifUrl: 'https://v2.exercisedb.io/image/YjgxvXJFtldjSV' },
            { id: '0314', name: 'incline dumbbell press', target: 'pectorals', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/vKyZc1iRADN4Lh' },

            // Back exercises
            { id: '0651', name: 'pull up', target: 'lats', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/aEVLsJj3oUtfL8' },
            { id: '0049', name: 'barbell bent over row', target: 'lats', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/T0ZYsz-pLgZZA4' },
            { id: '0609', name: 'lat pulldown', target: 'lats', equipment: 'cable', gifUrl: 'https://v2.exercisedb.io/image/ypSHgpNMLhQ5dd' },
            { id: '0032', name: 'barbell deadlift', target: 'spine', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/uDRhGBo6Hu70NB' },
            { id: '0317', name: 'dumbbell row', target: 'lats', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/Hg87HrIgPxg4bT' },

            // Shoulders
            { id: '0115', name: 'overhead press', target: 'delts', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/aR0xnSAIwfzx1Q' },
            { id: '0338', name: 'lateral raise', target: 'delts', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/bjqFNdPaR2EjFJ' },
            { id: '0310', name: 'front raise', target: 'delts', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/1wdNKU-mMC30cJ' },
            { id: '0189', name: 'face pull', target: 'delts', equipment: 'cable', gifUrl: 'https://v2.exercisedb.io/image/AXYFc7zfOvKT4l' },

            // Arms
            { id: '0023', name: 'barbell curl', target: 'biceps', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/k9wXfC3NsWZRty' },
            { id: '0311', name: 'hammer curl', target: 'biceps', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/A33hpuJLYu7DqE' },
            { id: '0670', name: 'tricep pushdown', target: 'triceps', equipment: 'cable', gifUrl: 'https://v2.exercisedb.io/image/YlElzfb1YP6g6z' },
            { id: '0413', name: 'overhead tricep extension', target: 'triceps', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/7v-pHJJM8yghcN' },
            { id: '0033', name: 'close grip bench press', target: 'triceps', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/B0HA2t8Tl2HRZM' },

            // Abs
            { id: '0138', name: 'crunch', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/2W1cwcg8R0T6fO' },
            { id: '0634', name: 'plank', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/l8Lh2xeYs0AEMn' },
            { id: '0085', name: 'bicycle crunch', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/Cl5imJSKfZqGxq' },
            { id: '1407', name: 'leg raise', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://v2.exercisedb.io/image/hTANxgYvhPQl1s' },

            // Legs
            { id: '0043', name: 'barbell squat', target: 'quads', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/YCFwaDHYpRqZk2' },
            { id: '0607', name: 'leg press', target: 'quads', equipment: 'machine', gifUrl: 'https://v2.exercisedb.io/image/73fQlx5mNEKNHB' },
            { id: '0615', name: 'leg extension', target: 'quads', equipment: 'machine', gifUrl: 'https://v2.exercisedb.io/image/AXsYPPuHaA17fN' },
            { id: '0611', name: 'leg curl', target: 'hamstrings', equipment: 'machine', gifUrl: 'https://v2.exercisedb.io/image/0-w9OKg6HYt5q7' },
            { id: '0360', name: 'romanian deadlift', target: 'hamstrings', equipment: 'barbell', gifUrl: 'https://v2.exercisedb.io/image/fW6o3WIxwEPIX6' },
            { id: '0331', name: 'lunge', target: 'glutes', equipment: 'dumbbell', gifUrl: 'https://v2.exercisedb.io/image/bBDaUGSl5JJ8Z2' },
            { id: '1394', name: 'standing calf raise', target: 'calves', equipment: 'machine', gifUrl: 'https://v2.exercisedb.io/image/f59qDpxV4OALjE' }
        ];
    }
};

// Export for use in other modules
window.API = API;
