/* ============================================
   Exercise Library
   ============================================ */

const ExerciseLibrary = {
    allExercises: [],
    filteredExercises: [],
    currentFilters: {
        search: '',
        muscle: '',
        equipment: '',
        source: ''
    },

    /**
     * Initialize exercise library
     */
    init() {
        this.attachEventListeners();
        this.loadInitialExercises();
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Search input
        const searchInput = document.getElementById('exercise-search');
        searchInput.addEventListener('input', Utils.debounce((e) => {
            this.currentFilters.search = e.target.value;
            this.applyFilters();
        }, 300));

        // Filter dropdowns
        document.getElementById('filter-muscle').addEventListener('change', (e) => {
            this.currentFilters.muscle = e.target.value;
            this.applyFilters();
        });

        document.getElementById('filter-equipment').addEventListener('change', (e) => {
            this.currentFilters.equipment = e.target.value;
            this.applyFilters();
        });

        document.getElementById('filter-source').addEventListener('change', (e) => {
            this.currentFilters.source = e.target.value;
            this.applyFilters();
        });

        // Modal close button
        document.querySelector('#exercise-modal .modal-close').addEventListener('click', () => {
            Utils.hideModal('exercise-modal');
        });

        // Close modal on background click
        document.getElementById('exercise-modal').addEventListener('click', (e) => {
            if (e.target.id === 'exercise-modal') {
                Utils.hideModal('exercise-modal');
            }
        });
    },

    /**
     * Load initial exercises (from cache or API)
     */
    async loadInitialExercises() {
        Utils.showLoading('library-loading');

        try {
            // Load exercises from all muscle groups
            this.allExercises = await API.getAllCachedExercises();
            this.filteredExercises = [...this.allExercises];

            // Render exercises
            this.renderExercises(this.filteredExercises, 'library-exercise-grid');

            Utils.hideLoading('library-loading');
        } catch (error) {
            console.error('Error loading exercises:', error);
            Utils.hideLoading('library-loading');
            Utils.showToast('Error loading exercises', 'error');
        }
    },

    /**
     * Apply filters to exercise list
     */
    applyFilters() {
        let filtered = [...this.allExercises];

        // Apply search filter
        if (this.currentFilters.search) {
            const searchLower = this.currentFilters.search.toLowerCase();
            filtered = filtered.filter(ex =>
                ex.name.toLowerCase().includes(searchLower) ||
                ex.target.toLowerCase().includes(searchLower) ||
                ex.equipment.toLowerCase().includes(searchLower)
            );
        }

        // Apply muscle filter
        if (this.currentFilters.muscle) {
            const targets = API.MUSCLE_MAP[this.currentFilters.muscle] || [this.currentFilters.muscle];
            filtered = filtered.filter(ex => targets.includes(ex.target));
        }

        // Apply equipment filter
        if (this.currentFilters.equipment) {
            filtered = filtered.filter(ex =>
                ex.equipment.toLowerCase().includes(this.currentFilters.equipment.toLowerCase())
            );
        }

        // Apply source filter
        if (this.currentFilters.source) {
            filtered = filtered.filter(ex =>
                (ex.source || '') === this.currentFilters.source
            );
        }

        this.filteredExercises = filtered;
        this.renderExercises(filtered, 'library-exercise-grid');
    },

    /**
     * Render exercises in a grid
     */
    renderExercises(exercises, containerId) {
        const container = document.getElementById(containerId);

        if (!exercises || exercises.length === 0) {
            container.innerHTML = '<p class="empty-state">No exercises found.</p>';
            return;
        }

        container.innerHTML = exercises.map(exercise => this.createExerciseCard(exercise)).join('');

        // Attach click handlers
        container.querySelectorAll('.exercise-card').forEach(card => {
            card.addEventListener('click', () => {
                const exerciseId = card.getAttribute('data-exercise-id');
                const exercise = exercises.find(ex => ex.id === exerciseId);
                if (exercise) {
                    this.showExerciseDetail(exercise);
                }
            });
        });
    },

    /**
     * Create exercise card HTML
     */
    createExerciseCard(exercise) {
        const sourceBadge = exercise.source === 'la-fitness'
            ? '<span class="badge badge-la-fitness">LA Fitness</span>'
            : '';

        return `
            <div class="card exercise-card" data-exercise-id="${exercise.id}">
                <img
                    src="${exercise.gifUrl}"
                    alt="${exercise.name}"
                    class="exercise-card-image"
                    loading="lazy"
                    onerror="this.src=''; this.style.background='linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)'; this.onerror=null;"
                >
                <h3 class="exercise-card-title">${Utils.capitalize(exercise.name)}</h3>
                <div class="exercise-card-meta">
                    <span class="badge">${Utils.capitalize(exercise.target)}</span>
                    <span class="badge">${Utils.capitalize(exercise.equipment)}</span>
                    ${sourceBadge}
                </div>
            </div>
        `;
    },

    /**
     * Show exercise detail modal
     */
    showExerciseDetail(exercise) {
        // Populate modal with exercise details
        document.getElementById('modal-exercise-name').textContent = Utils.capitalize(exercise.name);
        document.getElementById('modal-exercise-muscle').textContent = Utils.capitalize(exercise.target);
        document.getElementById('modal-exercise-equipment').textContent = Utils.capitalize(exercise.equipment);
        document.getElementById('modal-exercise-gif').src = exercise.gifUrl;
        document.getElementById('modal-exercise-gif').alt = exercise.name;

        // Source badge
        const sourceEl = document.getElementById('modal-exercise-source');
        if (exercise.source === 'la-fitness') {
            sourceEl.textContent = 'LA Fitness';
            sourceEl.classList.remove('hidden');
        } else {
            sourceEl.classList.add('hidden');
        }

        // Secondary muscles
        const secondaryEl = document.getElementById('modal-secondary-muscles');
        if (exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0) {
            secondaryEl.innerHTML = '<strong>Also works:</strong> ' +
                exercise.secondaryMuscles.map(m => `<span class="badge">${Utils.capitalize(m)}</span>`).join(' ');
            secondaryEl.classList.remove('hidden');
        } else {
            secondaryEl.innerHTML = '';
            secondaryEl.classList.add('hidden');
        }

        // Video link
        const videoEl = document.getElementById('modal-exercise-video');
        if (exercise.videoUrl) {
            videoEl.innerHTML = `
                <h4>Learn More</h4>
                <a href="${exercise.videoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
                    View Instructions &amp; Video
                </a>
            `;
            videoEl.classList.remove('hidden');
        } else {
            videoEl.innerHTML = '';
            videoEl.classList.add('hidden');
        }

        // Instructions: use exercise-specific if available, else generic fallback
        const instructions = (exercise.instructions && exercise.instructions.length > 0)
            ? exercise.instructions
            : this.generateInstructions(exercise);
        const instructionsList = document.getElementById('modal-exercise-instructions');
        instructionsList.innerHTML = instructions.map(step => `<li>${step}</li>`).join('');

        // Add to workout button
        const addButton = document.getElementById('modal-add-to-workout');
        addButton.onclick = () => {
            WorkoutGenerator.addExerciseToBuilder(exercise);
            Utils.hideModal('exercise-modal');
            Utils.showToast(`Added ${exercise.name} to workout`, 'success');
        };

        // Show modal
        Utils.showModal('exercise-modal');
    },

    /**
     * Generate generic instructions (since API doesn't provide them)
     */
    generateInstructions(exercise) {
        // Generic instructions based on exercise type
        const instructions = [
            'Position yourself properly and ensure good form before starting.',
            'Perform the movement in a controlled manner, focusing on the target muscle.',
            'Breathe properly throughout the exercise (exhale on exertion).',
            'Complete the full range of motion without using momentum.',
            'Rest adequately between sets to maintain proper form.'
        ];

        return instructions;
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    ExerciseLibrary.init();
});

// Export for use in other modules
window.ExerciseLibrary = ExerciseLibrary;
