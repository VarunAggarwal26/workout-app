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
        const laFitnessData = window.LA_FITNESS_EXERCISES || [];
        return [
            // Chest exercises
            { id: '0025', name: 'barbell bench press', target: 'pectorals', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/192/Bench-press-1.png' },
            { id: '0303', name: 'dumbbell fly', target: 'pectorals', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/238/2fc242d3-5bdd-4f97-99bd-678adb8c96fc.png' },
            { id: '0662', name: 'push up', target: 'pectorals', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/1080/c4bf7ba1-6058-4d14-928f-7187885d5d57.webp' },
            { id: '0160', name: 'cable crossover', target: 'pectorals', equipment: 'cable', gifUrl: 'https://wger.de/media/exercise-images/71/Cable-crossover-2.png' },
            { id: '0314', name: 'incline dumbbell press', target: 'pectorals', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/16/Incline-press-1.png' },

            // Back exercises
            { id: '0651', name: 'pull up', target: 'lats', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/181/Chin-ups-2.png' },
            { id: '0049', name: 'barbell bent over row', target: 'lats', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/109/Barbell-rear-delt-row-1.png' },
            { id: '0609', name: 'lat pulldown', target: 'lats', equipment: 'cable', gifUrl: 'https://wger.de/media/exercise-images/158/02e8a7c3-dc67-434e-a4bc-77fdecf84b49.webp' },
            { id: '0032', name: 'barbell deadlift', target: 'spine', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/161/Dead-lifts-2.png' },
            { id: '0317', name: 'dumbbell row', target: 'lats', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/1085/2f9a9f90-ea2e-4f3f-b8ca-19aea162fe2d.jpg' },

            // Shoulders
            { id: '0115', name: 'overhead press', target: 'delts', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/119/seated-barbell-shoulder-press-large-1.png' },
            { id: '0338', name: 'lateral raise', target: 'delts', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/148/lateral-dumbbell-raises-large-2.png' },
            { id: '0310', name: 'front raise', target: 'delts', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/1745/9c92843a-6b90-428b-a868-9af4b11bad38.jpg' },
            { id: '0189', name: 'face pull', target: 'delts', equipment: 'cable', gifUrl: 'https://wger.de/media/exercise-images/1639/8927346e-f5ca-4795-bdf1-5ac9309401e7.webp' },

            // Arms
            { id: '0023', name: 'barbell curl', target: 'biceps', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/74/Bicep-curls-1.png' },
            { id: '0311', name: 'hammer curl', target: 'biceps', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/86/Bicep-hammer-curl-1.png' },
            { id: '0670', name: 'tricep pushdown', target: 'triceps', equipment: 'cable', gifUrl: 'https://wger.de/media/exercise-images/659/a60452f1-e2ea-43fe-baa6-c1a2208d060c.png' },
            { id: '0413', name: 'overhead tricep extension', target: 'triceps', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/1336/ebf88217-df26-4ef7-94cb-f0c2220c6abe.webp' },
            { id: '0033', name: 'close grip bench press', target: 'triceps', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/61/Close-grip-bench-press-1.png' },

            // Abs
            { id: '0138', name: 'crunch', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/91/Crunches-1.png' },
            { id: '0634', name: 'plank', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/458/b7bd9c28-9f1d-4647-bd17-ab6a3adf5770.png' },
            { id: '0085', name: 'bicycle crunch', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/176/Cross-body-crunch-1.png' },
            { id: '1407', name: 'leg raise', target: 'abs', equipment: 'bodyweight', gifUrl: 'https://wger.de/media/exercise-images/125/Leg-raises-2.png' },

            // Legs
            { id: '0043', name: 'barbell squat', target: 'quads', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/191/Front-squat-1-857x1024.png' },
            { id: '0607', name: 'leg press', target: 'quads', equipment: 'machine', gifUrl: 'https://wger.de/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp' },
            { id: '0615', name: 'leg extension', target: 'quads', equipment: 'machine', gifUrl: 'https://wger.de/media/exercise-images/851/4d621b17-f6cb-4107-97c0-9f44e9a2dbc6.webp' },
            { id: '0611', name: 'leg curl', target: 'hamstrings', equipment: 'machine', gifUrl: 'https://wger.de/media/exercise-images/154/lying-leg-curl-machine-large-1.png' },
            { id: '0360', name: 'romanian deadlift', target: 'hamstrings', equipment: 'barbell', gifUrl: 'https://wger.de/media/exercise-images/1652/0306c8c0-70cc-45d4-92de-6fa72ceaa834.webp' },
            { id: '0331', name: 'lunge', target: 'glutes', equipment: 'dumbbell', gifUrl: 'https://wger.de/media/exercise-images/113/Walking-lunges-1.png' },
            { id: '1394', name: 'standing calf raise', target: 'calves', equipment: 'machine', gifUrl: 'https://wger.de/media/exercise-images/1243/53d4fabe-c994-4907-873f-8d82813a9832.png' }
        ].concat(laFitnessData);
    }
};

// Export for use in other modules
window.API = API;
