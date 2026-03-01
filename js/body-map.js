/* ============================================
   Interactive Body Map
   ============================================ */

const BodyMap = {
    currentView: 'front',
    selectedMuscle: null,

    /**
     * Initialize body map
     */
    init() {
        this.createBodyMapSVG();
        this.attachEventListeners();
    },

    /**
     * Create image-based body map with clickable regions
     */
    createBodyMapSVG() {
        // Front view - using actual body image
        const frontHTML = `
            <div class="body-map-image-container">
                <img src="https://st4.depositphotos.com/2741165/25210/v/1600/depositphotos_252102192-stock-illustration-human-body-anatomy-male-man.jpg"
                     alt="Human Body Front View"
                     class="body-image"
                     usemap="#body-map-front">
                <map name="body-map-front">
                    <!-- Shoulders -->
                    <area shape="circle" coords="135,155,35" class="muscle-region" data-muscle="shoulders" alt="Shoulders">
                    <area shape="circle" coords="265,155,35" class="muscle-region" data-muscle="shoulders" alt="Shoulders">

                    <!-- Chest -->
                    <area shape="rect" coords="150,140,250,210" class="muscle-region" data-muscle="chest" alt="Chest">

                    <!-- Biceps -->
                    <area shape="circle" coords="100,220,30" class="muscle-region" data-muscle="biceps" alt="Biceps">
                    <area shape="circle" coords="300,220,30" class="muscle-region" data-muscle="biceps" alt="Biceps">

                    <!-- Abs -->
                    <area shape="rect" coords="165,220,235,340" class="muscle-region" data-muscle="abs" alt="Abs">

                    <!-- Forearms -->
                    <area shape="rect" coords="75,280,110,380" class="muscle-region" data-muscle="forearms" alt="Forearms">
                    <area shape="rect" coords="290,280,325,380" class="muscle-region" data-muscle="forearms" alt="Forearms">

                    <!-- Quads -->
                    <area shape="rect" coords="150,380,190,560" class="muscle-region" data-muscle="quads" alt="Quadriceps">
                    <area shape="rect" coords="210,380,250,560" class="muscle-region" data-muscle="quads" alt="Quadriceps">

                    <!-- Calves -->
                    <area shape="rect" coords="150,570,190,720" class="muscle-region" data-muscle="calves" alt="Calves">
                    <area shape="rect" coords="210,570,250,720" class="muscle-region" data-muscle="calves" alt="Calves">
                </map>

                <!-- Clickable overlays for better interaction -->
                <div class="muscle-overlay" data-muscle="shoulders" style="top: 12%; left: 20%; width: 20%; height: 8%;"></div>
                <div class="muscle-overlay" data-muscle="shoulders" style="top: 12%; right: 20%; width: 20%; height: 8%;"></div>
                <div class="muscle-overlay" data-muscle="chest" style="top: 16%; left: 37%; width: 26%; height: 10%;"></div>
                <div class="muscle-overlay" data-muscle="biceps" style="top: 20%; left: 12%; width: 12%; height: 12%;"></div>
                <div class="muscle-overlay" data-muscle="biceps" style="top: 20%; right: 12%; width: 12%; height: 12%;"></div>
                <div class="muscle-overlay" data-muscle="abs" style="top: 28%; left: 41%; width: 18%; height: 16%;"></div>
                <div class="muscle-overlay" data-muscle="forearms" style="top: 35%; left: 10%; width: 10%; height: 15%;"></div>
                <div class="muscle-overlay" data-muscle="forearms" style="top: 35%; right: 10%; width: 10%; height: 15%;"></div>
                <div class="muscle-overlay" data-muscle="quads" style="top: 52%; left: 37%; width: 11%; height: 23%;"></div>
                <div class="muscle-overlay" data-muscle="quads" style="top: 52%; left: 52%; width: 11%; height: 23%;"></div>
                <div class="muscle-overlay" data-muscle="calves" style="top: 77%; left: 37%; width: 11%; height: 17%;"></div>
                <div class="muscle-overlay" data-muscle="calves" style="top: 77%; left: 52%; width: 11%; height: 17%;"></div>
            </div>
        `;

        // Back view - using flipped version of same image
        const backHTML = `
            <div class="body-map-image-container">
                <img src="https://st4.depositphotos.com/2741165/25210/v/1600/depositphotos_252102192-stock-illustration-human-body-anatomy-male-man.jpg"
                     alt="Human Body Back View"
                     class="body-image body-image-back"
                     usemap="#body-map-back">
                <map name="body-map-back">
                    <!-- Shoulders (back) -->
                    <area shape="circle" coords="135,155,35" class="muscle-region" data-muscle="shoulders" alt="Shoulders">
                    <area shape="circle" coords="265,155,35" class="muscle-region" data-muscle="shoulders" alt="Shoulders">

                    <!-- Back -->
                    <area shape="rect" coords="140,140,260,320" class="muscle-region" data-muscle="back" alt="Back">

                    <!-- Triceps -->
                    <area shape="circle" coords="100,220,30" class="muscle-region" data-muscle="triceps" alt="Triceps">
                    <area shape="circle" coords="300,220,30" class="muscle-region" data-muscle="triceps" alt="Triceps">

                    <!-- Glutes -->
                    <area shape="rect" coords="160,340,240,420" class="muscle-region" data-muscle="glutes" alt="Glutes">

                    <!-- Hamstrings -->
                    <area shape="rect" coords="150,420,190,560" class="muscle-region" data-muscle="hamstrings" alt="Hamstrings">
                    <area shape="rect" coords="210,420,250,560" class="muscle-region" data-muscle="hamstrings" alt="Hamstrings">

                    <!-- Calves (back) -->
                    <area shape="rect" coords="150,570,190,720" class="muscle-region" data-muscle="calves" alt="Calves">
                    <area shape="rect" coords="210,570,250,720" class="muscle-region" data-muscle="calves" alt="Calves">
                </map>

                <!-- Clickable overlays for better interaction -->
                <div class="muscle-overlay" data-muscle="shoulders" style="top: 12%; left: 20%; width: 20%; height: 8%;"></div>
                <div class="muscle-overlay" data-muscle="shoulders" style="top: 12%; right: 20%; width: 20%; height: 8%;"></div>
                <div class="muscle-overlay" data-muscle="back" style="top: 16%; left: 35%; width: 30%; height: 24%;"></div>
                <div class="muscle-overlay" data-muscle="triceps" style="top: 20%; left: 12%; width: 12%; height: 12%;"></div>
                <div class="muscle-overlay" data-muscle="triceps" style="top: 20%; right: 12%; width: 12%; height: 12%;"></div>
                <div class="muscle-overlay" data-muscle="glutes" style="top: 44%; left: 40%; width: 20%; height: 11%;"></div>
                <div class="muscle-overlay" data-muscle="hamstrings" style="top: 56%; left: 37%; width: 11%; height: 19%;"></div>
                <div class="muscle-overlay" data-muscle="hamstrings" style="top: 56%; left: 52%; width: 11%; height: 19%;"></div>
                <div class="muscle-overlay" data-muscle="calves" style="top: 77%; left: 37%; width: 11%; height: 17%;"></div>
                <div class="muscle-overlay" data-muscle="calves" style="top: 77%; left: 52%; width: 11%; height: 17%;"></div>
            </div>
        `;

        document.getElementById('body-map-front').innerHTML = frontHTML;
        document.getElementById('body-map-back').innerHTML = backHTML;

        // Attach click handlers to muscle regions
        this.attachMuscleClickHandlers();
    },

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Toggle view button
        document.getElementById('toggle-view').addEventListener('click', () => {
            this.toggleView();
        });

        // Clear selection button
        document.getElementById('clear-selection').addEventListener('click', () => {
            this.clearSelection();
        });
    },

    /**
     * Attach click handlers to muscle regions
     */
    attachMuscleClickHandlers() {
        // Handle muscle overlay clicks
        const muscleOverlays = document.querySelectorAll('.muscle-overlay');

        muscleOverlays.forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                const muscle = e.target.getAttribute('data-muscle');
                this.selectMuscle(muscle);
            });

            // Add hover effect
            overlay.addEventListener('mouseenter', (e) => {
                e.target.style.cursor = 'pointer';
            });
        });

        // Also handle image map area clicks as fallback
        const muscleRegions = document.querySelectorAll('.muscle-region');

        muscleRegions.forEach(region => {
            region.addEventListener('click', (e) => {
                const muscle = e.target.getAttribute('data-muscle');
                this.selectMuscle(muscle);
            });

            // Add hover effect
            region.addEventListener('mouseenter', (e) => {
                e.target.style.cursor = 'pointer';
            });
        });
    },

    /**
     * Toggle between front and back view
     */
    toggleView() {
        const frontMap = document.getElementById('body-map-front');
        const backMap = document.getElementById('body-map-back');
        const toggleBtn = document.getElementById('toggle-view');

        if (this.currentView === 'front') {
            frontMap.classList.remove('active');
            backMap.classList.add('active');
            this.currentView = 'back';
            toggleBtn.textContent = 'Switch to Front View';
        } else {
            backMap.classList.remove('active');
            frontMap.classList.add('active');
            this.currentView = 'front';
            toggleBtn.textContent = 'Switch to Back View';
        }

        // Reattach handlers after view change
        this.attachMuscleClickHandlers();

        // Reselect the current muscle if any
        if (this.selectedMuscle) {
            this.highlightMuscle(this.selectedMuscle);
        }
    },

    /**
     * Select a muscle and show exercises
     */
    async selectMuscle(muscle) {
        if (!muscle) return;

        this.selectedMuscle = muscle;

        // Update UI
        this.highlightMuscle(muscle);

        // Update title
        const muscleName = Utils.capitalize(muscle);
        document.getElementById('selected-muscle-name').textContent = `${muscleName} Exercises`;

        // Show loading state
        const exercisesSection = document.getElementById('selected-exercises');
        exercisesSection.classList.remove('hidden');

        const exerciseGrid = document.getElementById('exercise-grid');
        exerciseGrid.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading exercises...</p></div>';

        try {
            // Fetch exercises for this muscle
            const exercises = await API.getExercisesByMuscle(muscle);

            // Display exercises
            ExerciseLibrary.renderExercises(exercises, 'exercise-grid');

            if (exercises.length === 0) {
                exerciseGrid.innerHTML = '<p class="empty-state">No exercises found for this muscle group.</p>';
            }
        } catch (error) {
            console.error('Error loading exercises:', error);
            exerciseGrid.innerHTML = '<p class="empty-state">Error loading exercises. Please try again.</p>';
            Utils.showToast('Error loading exercises', 'error');
        }
    },

    /**
     * Highlight selected muscle
     */
    highlightMuscle(muscle) {
        // Remove previous selections from overlays
        document.querySelectorAll('.muscle-overlay').forEach(overlay => {
            overlay.classList.remove('selected');
        });

        // Remove previous selections from regions
        document.querySelectorAll('.muscle-region').forEach(region => {
            region.classList.remove('selected');
        });

        // Highlight selected muscle overlays
        document.querySelectorAll(`.muscle-overlay[data-muscle="${muscle}"]`).forEach(overlay => {
            overlay.classList.add('selected');
        });

        // Highlight selected muscle regions (fallback)
        document.querySelectorAll(`.muscle-region[data-muscle="${muscle}"]`).forEach(region => {
            region.classList.add('selected');
        });
    },

    /**
     * Clear muscle selection
     */
    clearSelection() {
        this.selectedMuscle = null;

        // Remove highlights from overlays
        document.querySelectorAll('.muscle-overlay').forEach(overlay => {
            overlay.classList.remove('selected');
        });

        // Remove highlights from regions
        document.querySelectorAll('.muscle-region').forEach(region => {
            region.classList.remove('selected');
        });

        // Hide exercises section
        document.getElementById('selected-exercises').classList.add('hidden');
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    BodyMap.init();
});

// Export for use in other modules
window.BodyMap = BodyMap;
