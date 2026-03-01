/* ============================================
   Workout Generator
   ============================================ */

const WorkoutGenerator = {
    currentWorkout: {
        id: null,
        name: '',
        exercises: [],
        created: null
    },

    /**
     * Initialize workout generator
     */
    init() {
        this.attachEventListeners();
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Create workout button
        document.getElementById('create-workout-btn').addEventListener('click', () => {
            this.openWorkoutBuilder();
        });

        // Generate workout button
        document.getElementById('generate-workout-btn').addEventListener('click', () => {
            this.generateWorkout();
        });

        // Save workout button
        document.getElementById('save-workout-btn').addEventListener('click', () => {
            this.saveWorkout();
        });

        // Cancel workout button
        document.getElementById('cancel-workout-btn').addEventListener('click', () => {
            this.closeWorkoutBuilder();
        });

        // Modal close button
        document.querySelector('#workout-builder-modal .modal-close').addEventListener('click', () => {
            this.closeWorkoutBuilder();
        });

        // Close modal on background click
        document.getElementById('workout-builder-modal').addEventListener('click', (e) => {
            if (e.target.id === 'workout-builder-modal') {
                this.closeWorkoutBuilder();
            }
        });
    },

    /**
     * Open workout builder modal
     */
    openWorkoutBuilder() {
        // Reset current workout
        this.currentWorkout = {
            id: Utils.generateId(),
            name: '',
            exercises: [],
            created: new Date().toISOString()
        };

        // Clear form
        document.getElementById('workout-name').value = '';
        document.getElementById('workout-exercises').innerHTML = '<p class="empty-state">Add exercises or generate a workout to get started.</p>';

        // Show modal
        Utils.showModal('workout-builder-modal');
    },

    /**
     * Close workout builder modal
     */
    closeWorkoutBuilder() {
        Utils.hideModal('workout-builder-modal');
    },

    /**
     * Generate workout based on type and goal
     */
    async generateWorkout() {
        const workoutType = document.getElementById('workout-type').value;
        const workoutGoal = document.getElementById('workout-goal').value;

        if (!workoutType) {
            Utils.showToast('Please select a workout type', 'warning');
            return;
        }

        Utils.showToast('Generating workout...', 'info');

        try {
            let exercises = [];

            // Generate based on workout type
            if (workoutType === 'full-body') {
                exercises = await this.generateFullBodyWorkout();
            } else if (workoutType === 'upper') {
                exercises = await this.generateUpperBodyWorkout();
            } else if (workoutType === 'lower') {
                exercises = await this.generateLowerBodyWorkout();
            }

            // Add sets/reps based on goal
            exercises = this.applySetsAndReps(exercises, workoutGoal);

            // Update current workout
            this.currentWorkout.exercises = exercises;

            // Render exercises
            this.renderWorkoutExercises();

            Utils.showToast('Workout generated!', 'success');
        } catch (error) {
            console.error('Error generating workout:', error);
            Utils.showToast('Error generating workout', 'error');
        }
    },

    /**
     * Generate full body workout
     */
    async generateFullBodyWorkout() {
        const muscleGroups = ['chest', 'back', 'shoulders', 'quads', 'hamstrings', 'biceps', 'triceps', 'abs'];
        const exercises = [];

        for (const muscle of muscleGroups) {
            const muscleExercises = await API.getExercisesByMuscle(muscle);
            if (muscleExercises.length > 0) {
                // Pick 1 random exercise per muscle group
                const randomExercise = muscleExercises[Math.floor(Math.random() * muscleExercises.length)];
                exercises.push(randomExercise);
            }
        }

        return Utils.shuffleArray(exercises).slice(0, 8);
    },

    /**
     * Generate upper body workout
     */
    async generateUpperBodyWorkout() {
        const muscleGroups = ['chest', 'back', 'shoulders', 'biceps', 'triceps'];
        const exercises = [];

        for (const muscle of muscleGroups) {
            const muscleExercises = await API.getExercisesByMuscle(muscle);
            if (muscleExercises.length > 0) {
                // Pick 2 random exercises per muscle group
                const shuffled = Utils.shuffleArray(muscleExercises);
                exercises.push(...shuffled.slice(0, 2));
            }
        }

        return Utils.shuffleArray(exercises).slice(0, 10);
    },

    /**
     * Generate lower body workout
     */
    async generateLowerBodyWorkout() {
        const muscleGroups = ['quads', 'hamstrings', 'glutes', 'calves', 'abs'];
        const exercises = [];

        for (const muscle of muscleGroups) {
            const muscleExercises = await API.getExercisesByMuscle(muscle);
            if (muscleExercises.length > 0) {
                // Pick 2 random exercises per muscle group
                const shuffled = Utils.shuffleArray(muscleExercises);
                exercises.push(...shuffled.slice(0, 2));
            }
        }

        return Utils.shuffleArray(exercises).slice(0, 8);
    },

    /**
     * Apply sets and reps based on goal
     */
    applySetsAndReps(exercises, goal) {
        const setsRepsMap = {
            'strength': { sets: 5, reps: 5 },
            'hypertrophy': { sets: 4, reps: 10 },
            'endurance': { sets: 3, reps: 15 }
        };

        const { sets, reps } = setsRepsMap[goal] || setsRepsMap['hypertrophy'];

        return exercises.map(ex => ({
            ...ex,
            sets,
            reps,
            weight: 0
        }));
    },

    /**
     * Add exercise to workout builder manually
     */
    addExerciseToBuilder(exercise) {
        // Check if exercise already exists
        if (this.currentWorkout.exercises.find(ex => ex.id === exercise.id)) {
            Utils.showToast('Exercise already in workout', 'warning');
            return;
        }

        // Add with default sets/reps
        this.currentWorkout.exercises.push({
            ...exercise,
            sets: 3,
            reps: 10,
            weight: 0
        });

        this.renderWorkoutExercises();
    },

    /**
     * Remove exercise from workout
     */
    removeExercise(exerciseId) {
        this.currentWorkout.exercises = this.currentWorkout.exercises.filter(ex => ex.id !== exerciseId);
        this.renderWorkoutExercises();
    },

    /**
     * Render workout exercises
     */
    renderWorkoutExercises() {
        const container = document.getElementById('workout-exercises');

        if (this.currentWorkout.exercises.length === 0) {
            container.innerHTML = '<p class="empty-state">Add exercises or generate a workout to get started.</p>';
            return;
        }

        container.innerHTML = this.currentWorkout.exercises.map(exercise => `
            <div class="workout-exercise-item">
                <div class="workout-exercise-info">
                    <div class="workout-exercise-name">${Utils.capitalize(exercise.name)}</div>
                    <div class="workout-exercise-inputs">
                        <label>
                            Sets:
                            <input
                                type="number"
                                value="${exercise.sets}"
                                min="1"
                                max="10"
                                data-exercise-id="${exercise.id}"
                                data-field="sets"
                            >
                        </label>
                        <label>
                            Reps:
                            <input
                                type="number"
                                value="${exercise.reps}"
                                min="1"
                                max="50"
                                data-exercise-id="${exercise.id}"
                                data-field="reps"
                            >
                        </label>
                    </div>
                </div>
                <button class="remove-exercise-btn" data-exercise-id="${exercise.id}">&times;</button>
            </div>
        `).join('');

        // Attach event listeners
        container.querySelectorAll('input').forEach(input => {
            input.addEventListener('change', (e) => {
                const exerciseId = e.target.getAttribute('data-exercise-id');
                const field = e.target.getAttribute('data-field');
                const value = parseInt(e.target.value);

                const exercise = this.currentWorkout.exercises.find(ex => ex.id === exerciseId);
                if (exercise) {
                    exercise[field] = value;
                }
            });
        });

        container.querySelectorAll('.remove-exercise-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseId = e.target.getAttribute('data-exercise-id');
                this.removeExercise(exerciseId);
            });
        });
    },

    /**
     * Save workout
     */
    saveWorkout() {
        const workoutName = document.getElementById('workout-name').value.trim();

        if (!workoutName) {
            Utils.showToast('Please enter a workout name', 'warning');
            return;
        }

        if (this.currentWorkout.exercises.length === 0) {
            Utils.showToast('Please add at least one exercise', 'warning');
            return;
        }

        this.currentWorkout.name = workoutName;

        // Save to storage
        if (Storage.saveWorkout(this.currentWorkout)) {
            Utils.showToast('Workout saved successfully!', 'success');
            this.closeWorkoutBuilder();

            // Refresh workout list if on workouts view
            if (document.getElementById('workouts-view').classList.contains('active')) {
                WorkoutTracker.loadWorkouts();
            }
        } else {
            Utils.showToast('Error saving workout', 'error');
        }
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    WorkoutGenerator.init();
});

// Export for use in other modules
window.WorkoutGenerator = WorkoutGenerator;
