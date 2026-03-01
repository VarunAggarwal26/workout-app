/* ============================================
   Workout Tracker
   ============================================ */

const WorkoutTracker = {
    activeWorkout: null,
    workoutStartTime: null,
    timerInterval: null,

    /**
     * Initialize workout tracker
     */
    init() {
        this.attachEventListeners();
        this.loadWorkouts();
        this.loadHistory();
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Export/Import buttons
        document.getElementById('export-data-btn').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('import-data-btn').addEventListener('click', () => {
            this.importData();
        });

        // Active workout modal
        document.querySelector('#active-workout-modal .modal-close').addEventListener('click', () => {
            this.pauseWorkout();
        });

        document.getElementById('finish-workout-btn').addEventListener('click', () => {
            this.finishWorkout();
        });

        document.getElementById('cancel-active-workout-btn').addEventListener('click', () => {
            this.cancelWorkout();
        });

        // File input for import
        document.getElementById('import-file-input').addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (file) {
                try {
                    const data = await Utils.parseJSONFile(file);
                    if (Storage.importData(data)) {
                        Utils.showToast('Data imported successfully!', 'success');
                        this.loadWorkouts();
                        this.loadHistory();
                    } else {
                        Utils.showToast('Error importing data', 'error');
                    }
                } catch (error) {
                    console.error('Import error:', error);
                    Utils.showToast('Invalid data file', 'error');
                }
            }
            e.target.value = ''; // Reset input
        });
    },

    /**
     * Load and display saved workouts
     */
    loadWorkouts() {
        const workouts = Storage.getWorkouts();
        const container = document.getElementById('workout-list');
        const emptyState = document.getElementById('empty-workouts');

        if (workouts.length === 0) {
            container.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        container.innerHTML = workouts.map(workout => `
            <div class="workout-item">
                <div class="workout-item-header">
                    <h3 class="workout-item-title">${workout.name}</h3>
                    <div class="workout-item-actions">
                        <button class="btn btn-primary btn-sm start-workout-btn" data-workout-id="${workout.id}">
                            Start
                        </button>
                        <button class="btn btn-secondary btn-sm view-workout-btn" data-workout-id="${workout.id}">
                            View
                        </button>
                        <button class="btn btn-danger btn-sm delete-workout-btn" data-workout-id="${workout.id}">
                            Delete
                        </button>
                    </div>
                </div>
                <div class="workout-item-info">
                    ${workout.exercises.length} exercises • Created ${Utils.formatDate(workout.created)}
                </div>
            </div>
        `).join('');

        // Attach event listeners
        container.querySelectorAll('.start-workout-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const workoutId = e.target.getAttribute('data-workout-id');
                this.startWorkout(workoutId);
            });
        });

        container.querySelectorAll('.view-workout-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const workoutId = e.target.getAttribute('data-workout-id');
                this.viewWorkout(workoutId);
            });
        });

        container.querySelectorAll('.delete-workout-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const workoutId = e.target.getAttribute('data-workout-id');
                if (confirm('Are you sure you want to delete this workout?')) {
                    this.deleteWorkout(workoutId);
                }
            });
        });
    },

    /**
     * Load and display workout history
     */
    loadHistory() {
        const history = Storage.getWorkoutHistory(50); // Load last 50 entries
        const container = document.getElementById('history-list');
        const emptyState = document.getElementById('empty-history');

        if (history.length === 0) {
            container.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        container.innerHTML = history.map(session => `
            <div class="history-item">
                <div class="history-item-header">
                    <h3 class="history-item-title">${session.workoutName || 'Workout'}</h3>
                    <div class="history-item-actions">
                        <button class="btn btn-secondary btn-sm view-history-btn" data-session-id="${session.id}">
                            View
                        </button>
                        <button class="btn btn-danger btn-sm delete-history-btn" data-session-id="${session.id}">
                            Delete
                        </button>
                    </div>
                </div>
                <div class="workout-item-info">
                    ${Utils.formatDate(session.date)} • Duration: ${Utils.formatDuration(session.duration || 0)} • ${session.exercises.length} exercises
                </div>
            </div>
        `).join('');

        // Attach event listeners
        container.querySelectorAll('.view-history-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sessionId = e.target.getAttribute('data-session-id');
                this.viewHistory(sessionId);
            });
        });

        container.querySelectorAll('.delete-history-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sessionId = e.target.getAttribute('data-session-id');
                if (confirm('Are you sure you want to delete this history entry?')) {
                    this.deleteHistory(sessionId);
                }
            });
        });
    },

    /**
     * Start a workout
     */
    startWorkout(workoutId) {
        const workout = Storage.getWorkout(workoutId);
        if (!workout) {
            Utils.showToast('Workout not found', 'error');
            return;
        }

        // Initialize active workout
        this.activeWorkout = {
            workoutId: workout.id,
            workoutName: workout.name,
            startTime: Date.now(),
            exercises: workout.exercises.map(ex => ({
                ...ex,
                sets: Array(ex.sets).fill(null).map(() => ({
                    reps: ex.reps,
                    weight: 0,
                    completed: false
                }))
            }))
        };

        this.workoutStartTime = Date.now();

        // Render active workout
        this.renderActiveWorkout();

        // Start timer
        this.startTimer();

        // Show modal
        Utils.showModal('active-workout-modal');
    },

    /**
     * Render active workout
     */
    renderActiveWorkout() {
        if (!this.activeWorkout) return;

        document.getElementById('active-workout-name').textContent = this.activeWorkout.workoutName;

        const container = document.getElementById('active-workout-exercises');
        container.innerHTML = this.activeWorkout.exercises.map((exercise, exIndex) => `
            <div class="active-exercise">
                <h3 class="active-exercise-name">${Utils.capitalize(exercise.name)}</h3>
                <div class="active-exercise-sets">
                    ${exercise.sets.map((set, setIndex) => `
                        <div class="active-set">
                            <div class="active-set-number">Set ${setIndex + 1}</div>
                            <label>
                                Reps:
                                <input
                                    type="number"
                                    value="${set.reps}"
                                    min="1"
                                    data-ex-index="${exIndex}"
                                    data-set-index="${setIndex}"
                                    data-field="reps"
                                >
                            </label>
                            <label>
                                Weight:
                                <input
                                    type="number"
                                    value="${set.weight}"
                                    min="0"
                                    step="5"
                                    data-ex-index="${exIndex}"
                                    data-set-index="${setIndex}"
                                    data-field="weight"
                                >
                            </label>
                            <label>
                                <input
                                    type="checkbox"
                                    class="active-set-checkbox"
                                    ${set.completed ? 'checked' : ''}
                                    data-ex-index="${exIndex}"
                                    data-set-index="${setIndex}"
                                >
                                Done
                            </label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

        // Attach event listeners
        container.querySelectorAll('input[type="number"]').forEach(input => {
            input.addEventListener('change', (e) => {
                const exIndex = parseInt(e.target.getAttribute('data-ex-index'));
                const setIndex = parseInt(e.target.getAttribute('data-set-index'));
                const field = e.target.getAttribute('data-field');
                const value = parseFloat(e.target.value);

                this.activeWorkout.exercises[exIndex].sets[setIndex][field] = value;
            });
        });

        container.querySelectorAll('.active-set-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const exIndex = parseInt(e.target.getAttribute('data-ex-index'));
                const setIndex = parseInt(e.target.getAttribute('data-set-index'));

                this.activeWorkout.exercises[exIndex].sets[setIndex].completed = e.target.checked;
            });
        });
    },

    /**
     * Start workout timer
     */
    startTimer() {
        this.stopTimer(); // Clear any existing timer

        this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.workoutStartTime) / 1000);
            document.getElementById('workout-duration').textContent = Utils.formatDuration(elapsed);
        }, 1000);
    },

    /**
     * Stop workout timer
     */
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    /**
     * Pause workout
     */
    pauseWorkout() {
        Utils.hideModal('active-workout-modal');
        // Timer keeps running in background
    },

    /**
     * Finish workout
     */
    finishWorkout() {
        if (!this.activeWorkout) return;

        const duration = Math.floor((Date.now() - this.workoutStartTime) / 1000);

        // Save to history
        const session = {
            workoutId: this.activeWorkout.workoutId,
            workoutName: this.activeWorkout.workoutName,
            duration,
            exercises: this.activeWorkout.exercises
        };

        Storage.saveWorkoutHistory(session);

        Utils.showToast('Workout completed!', 'success');

        // Clean up
        this.stopTimer();
        this.activeWorkout = null;
        Utils.hideModal('active-workout-modal');

        // Refresh history if on history view
        if (document.getElementById('history-view').classList.contains('active')) {
            this.loadHistory();
        }
    },

    /**
     * Cancel active workout
     */
    cancelWorkout() {
        if (confirm('Are you sure you want to cancel this workout? Progress will not be saved.')) {
            this.stopTimer();
            this.activeWorkout = null;
            Utils.hideModal('active-workout-modal');
        }
    },

    /**
     * View workout details
     */
    viewWorkout(workoutId) {
        const workout = Storage.getWorkout(workoutId);
        if (!workout) return;

        alert(`Workout: ${workout.name}\n\nExercises:\n${workout.exercises.map(ex =>
            `- ${Utils.capitalize(ex.name)}: ${ex.sets} sets x ${ex.reps} reps`
        ).join('\n')}`);
    },

    /**
     * Delete workout
     */
    deleteWorkout(workoutId) {
        Storage.deleteWorkout(workoutId);
        Utils.showToast('Workout deleted', 'success');
        this.loadWorkouts();
    },

    /**
     * View workout history
     */
    viewHistory(sessionId) {
        const history = Storage.getWorkoutHistory();
        const session = history.find(h => h.id === sessionId);
        if (!session) return;

        alert(`Workout: ${session.workoutName}\nDate: ${Utils.formatDate(session.date)}\nDuration: ${Utils.formatDuration(session.duration)}\n\nExercises:\n${session.exercises.map(ex =>
            `- ${Utils.capitalize(ex.name)}: ${ex.sets.length} sets`
        ).join('\n')}`);
    },

    /**
     * Delete history entry
     */
    deleteHistory(sessionId) {
        Storage.deleteHistoryEntry(sessionId);
        Utils.showToast('History entry deleted', 'success');
        this.loadHistory();
    },

    /**
     * Export data
     */
    exportData() {
        const data = Storage.exportData();
        const filename = `workout-app-data-${new Date().toISOString().split('T')[0]}.json`;
        Utils.downloadJSON(data, filename);
        Utils.showToast('Data exported successfully!', 'success');
    },

    /**
     * Import data
     */
    importData() {
        document.getElementById('import-file-input').click();
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    WorkoutTracker.init();
});

// Export for use in other modules
window.WorkoutTracker = WorkoutTracker;
