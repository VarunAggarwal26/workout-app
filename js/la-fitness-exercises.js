/* ============================================
   LA Fitness Machine Exercises
   ============================================ */

const LA_FITNESS_EXERCISES = [
    // ---- CHEST ----
    {
        id: 'laf-001',
        name: 'chest press machine',
        target: 'pectorals',
        secondaryMuscles: ['triceps', 'delts'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/1655/b263c968-e067-4750-916a-d8758a7df23e.webp',
        instructions: [
            'Adjust the seat height so the handles are at chest level.',
            'Sit with your back flat against the pad and feet flat on the floor.',
            'Grip the handles with an overhand grip at chest width.',
            'Press the handles forward until your arms are nearly fully extended, without locking your elbows.',
            'Slowly return to the starting position with control.',
            'Exhale as you press out and inhale as you return.',
            'Keep your core engaged and avoid arching your back throughout the movement.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/09/17/weight-machines-101-chest-machines/',
        source: 'la-fitness'
    },
    {
        id: 'laf-002',
        name: 'seated incline chest press',
        target: 'pectorals',
        secondaryMuscles: ['triceps', 'delts'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/16/Incline-press-1.png',
        instructions: [
            'Adjust the seat so the handles are level with your upper chest.',
            'Sit back firmly against the pad with feet flat on the floor.',
            'Grip the handles and push them up and away from your body.',
            'Extend your arms without locking your elbows at the top.',
            'Pause briefly, then reverse the motion with control.',
            'Stop just before the weight stack rests and repeat.',
            'Keep your back pressed against the pad throughout the exercise.'
        ],
        videoUrl: 'https://blog.lafitness.com/2015/09/13/how-to-use-the-seated-incline-chest-press-machine/',
        source: 'la-fitness'
    },
    {
        id: 'laf-003',
        name: 'chest fly machine',
        target: 'pectorals',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/98/Butterfly-machine-2.png',
        instructions: [
            'Adjust the seat height so the handles are at chest level.',
            'Sit with your back flat against the pad and grip the handles.',
            'Keep a slight bend in your elbows throughout the entire movement.',
            'Bring the handles together in front of your chest in a hugging motion.',
            'Squeeze your chest muscles at the point where the handles meet.',
            'Slowly return to the starting position, feeling a stretch across your chest.',
            'Maintain the same elbow angle throughout — do not straighten or bend your arms further.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/09/17/weight-machines-101-chest-machines/',
        source: 'la-fitness'
    },
    {
        id: 'laf-004',
        name: 'cable crossover',
        target: 'pectorals',
        secondaryMuscles: ['delts'],
        equipment: 'cable',
        gifUrl: 'https://wger.de/media/exercise-images/71/Cable-crossover-2.png',
        instructions: [
            'Set both pulleys to the high position and select your weight.',
            'Stand in the center of the cable station with one foot slightly forward for balance.',
            'Grip a handle in each hand and step forward so you feel a slight stretch in your chest.',
            'With a slight bend in your elbows, bring your hands together in a wide arc in front of your chest.',
            'Squeeze your chest muscles at the bottom of the movement.',
            'Slowly return to the starting position with control.',
            'Keep your core tight and avoid leaning too far forward.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/09/17/weight-machines-101-chest-machines/',
        source: 'la-fitness'
    },

    // ---- BACK ----
    {
        id: 'laf-005',
        name: 'lat pulldown machine',
        target: 'lats',
        secondaryMuscles: ['traps'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/158/02e8a7c3-dc67-434e-a4bc-77fdecf84b49.webp',
        instructions: [
            'Sit down and adjust the thigh pad to fit firmly against the top of your thighs.',
            'Reach up and grip the bar slightly wider than shoulder width with an overhand grip.',
            'Lean back slightly, no more than 30 degrees, and keep your chest up.',
            'Pull the bar down toward your upper chest by driving your elbows toward the floor.',
            'Squeeze your shoulder blades together at the bottom of the movement.',
            'Slowly return the bar to the starting position with arms fully extended.',
            'Avoid swinging your body or using momentum to pull the weight down.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/10/04/weight-machines-101-back-machines-2/',
        source: 'la-fitness'
    },
    {
        id: 'laf-006',
        name: 'seated row machine',
        target: 'lats',
        secondaryMuscles: ['traps'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/143/Cable-seated-rows-2.png',
        instructions: [
            'Sit on the machine and adjust the chest pad so you can reach the handles with arms extended.',
            'Plant your feet firmly on the foot platform or floor.',
            'Grip the handles and sit upright with your chest against the pad.',
            'Pull the handles toward your torso, squeezing your shoulder blades together.',
            'Focus on using your back muscles, not your biceps, to drive the movement.',
            'Slowly return to the starting position without letting the weight slam.',
            'Keep your back straight and avoid rounding your shoulders throughout the exercise.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/10/04/weight-machines-101-back-machines-2/',
        source: 'la-fitness'
    },

    // ---- SHOULDERS ----
    {
        id: 'laf-007',
        name: 'shoulder press machine',
        target: 'delts',
        secondaryMuscles: ['triceps'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/53/Shoulder-press-machine-2.png',
        instructions: [
            'Adjust the seat so the handles are at shoulder height.',
            'Sit with your back firmly against the pad and feet flat on the floor.',
            'Grip the handles with an overhand grip at shoulder width.',
            'Press the handles upward until your arms are nearly fully extended.',
            'Do not lock your elbows at the top of the movement.',
            'Lower the handles back to shoulder height with control.',
            'Keep your core engaged and avoid arching your lower back.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/10/15/weight-machines-101-shoulders/',
        source: 'la-fitness'
    },
    {
        id: 'laf-008',
        name: 'lateral raise machine',
        target: 'delts',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/1654/aa724a58-b3b5-4522-b278-1155416236a5.jpg',
        instructions: [
            'Adjust the seat height so the pivot point aligns with your shoulder joint.',
            'Sit with your back against the pad and place your arms against the arm pads.',
            'Select an appropriate weight — start light as this is an isolation movement.',
            'Raise your arms out to the sides until they are parallel with the floor.',
            'Pause briefly at the top of the movement.',
            'Lower your arms back to the starting position slowly and with control.',
            'Avoid shrugging your shoulders — keep them relaxed and down.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/10/15/weight-machines-101-shoulders/',
        source: 'la-fitness'
    },

    // ---- ARMS ----
    {
        id: 'laf-009',
        name: 'bicep curl machine',
        target: 'biceps',
        secondaryMuscles: ['forearms'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/81/Biceps-curl-1.png',
        instructions: [
            'Adjust the seat so that the back of your upper arms rest flat on the pad.',
            'Grip the handles with an underhand grip, palms facing up.',
            'Curl the handles toward your shoulders by bending at the elbows.',
            'Squeeze your biceps at the top of the movement.',
            'Slowly lower the handles back to the starting position.',
            'Do not swing, sway, or use your back to help finish a rep.',
            'Your shoulders and upper arms should remain locked in the same position during the entire exercise.'
        ],
        videoUrl: 'https://blog.lafitness.com/2014/01/03/weight-machines-101-arm-machines-biceps/',
        source: 'la-fitness'
    },
    {
        id: 'laf-010',
        name: 'tricep pushdown cable',
        target: 'triceps',
        secondaryMuscles: [],
        equipment: 'cable',
        gifUrl: 'https://wger.de/media/exercise-images/659/a60452f1-e2ea-43fe-baa6-c1a2208d060c.png',
        instructions: [
            'Attach a straight bar or rope to the high pulley of the cable machine.',
            'Stand facing the machine with feet shoulder-width apart.',
            'Grip the bar with an overhand grip and tuck your elbows tight to your sides.',
            'Push the bar downward by straightening your arms until they are fully extended.',
            'Squeeze your triceps at the bottom of the movement.',
            'Slowly allow the bar to return to the starting position.',
            'Keep your upper arms stationary throughout — only your forearms should move.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/09/27/weight-machines-101-arm-machines-triceps/',
        source: 'la-fitness'
    },
    {
        id: 'laf-011',
        name: 'tricep extension machine',
        target: 'triceps',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/1336/ebf88217-df26-4ef7-94cb-f0c2220c6abe.webp',
        instructions: [
            'Adjust the seat so your elbows align with the pivot point of the machine.',
            'Sit with your back against the pad and place your arms on the arm rests.',
            'Grip the handles and extend your arms downward, straightening them fully.',
            'Squeeze your triceps at the bottom of the movement.',
            'Slowly return to the starting position with control.',
            'Keep your upper arms stationary on the pad throughout the exercise.',
            'Avoid using momentum — use a slow and controlled motion.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/09/27/weight-machines-101-arm-machines-triceps/',
        source: 'la-fitness'
    },

    // ---- LEGS ----
    {
        id: 'laf-012',
        name: 'leg press machine',
        target: 'quads',
        secondaryMuscles: ['hamstrings', 'glutes'],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp',
        instructions: [
            'Sit on the machine with your back flat against the backrest pad.',
            'Place your feet shoulder-width apart and flat on the platform.',
            'Push the platform away by extending your legs, keeping a slight bend in your knees at the top.',
            'Do NOT lock your knees at full extension.',
            'Slowly lower the weight, bringing your knees toward your chest to about a 90-degree angle.',
            'Push back to the starting position and repeat.',
            'Keep your feet straight and parallel, and tighten your core throughout the movement.'
        ],
        videoUrl: 'https://blog.lafitness.com/2015/10/13/how-to-do-a-machine-leg-press/',
        source: 'la-fitness'
    },
    {
        id: 'laf-013',
        name: 'leg extension machine',
        target: 'quads',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/851/4d621b17-f6cb-4107-97c0-9f44e9a2dbc6.webp',
        instructions: [
            'Adjust the backrest so your knees align with the pivot point of the machine.',
            'Sit with your back against the pad and hook your ankles behind the lower pad.',
            'Grip the side handles for stability.',
            'Extend your legs upward until they are nearly straight, squeezing your quads.',
            'Do not lock your knees at the top of the movement.',
            'Slowly lower the weight back to the starting position.',
            'Use a controlled motion throughout and avoid swinging your legs.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/11/19/weight-machines-101-leg-machines-part-1/',
        source: 'la-fitness'
    },
    {
        id: 'laf-014',
        name: 'leg curl machine',
        target: 'hamstrings',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/154/lying-leg-curl-machine-large-1.png',
        instructions: [
            'Adjust the machine so the ankle pad sits just above your heels when lying face down.',
            'Lie face down on the bench and grip the handles for stability.',
            'Curl your legs upward by bending at the knees, bringing your heels toward your glutes.',
            'Squeeze your hamstrings at the top of the movement.',
            'Slowly lower the weight back to the starting position.',
            'Keep your hips pressed against the bench throughout the exercise.',
            'Avoid jerking the weight up — use a smooth, controlled motion.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/11/19/weight-machines-101-leg-machines-part-1/',
        source: 'la-fitness'
    },
    {
        id: 'laf-015',
        name: 'hip abduction machine',
        target: 'glutes',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/1748/923a3ff7-c269-49bd-9f03-697151a40f06.jpg',
        instructions: [
            'Sit on the machine with your back against the pad.',
            'Place your legs against the inner thigh pads with feet on the foot rests.',
            'Select an appropriate weight — start light.',
            'Push your legs apart against the pads as far as comfortable.',
            'Squeeze your outer glutes at the widest point.',
            'Slowly return to the starting position with control.',
            'Keep your back flat against the pad and avoid leaning forward.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/12/03/weight-machines-101-leg-machines-complete-leg-exercises-part-2/',
        source: 'la-fitness'
    },
    {
        id: 'laf-016',
        name: 'calf raise machine',
        target: 'calves',
        secondaryMuscles: [],
        equipment: 'machine',
        gifUrl: 'https://wger.de/media/exercise-images/1243/53d4fabe-c994-4907-873f-8d82813a9832.png',
        instructions: [
            'Stand on the foot platform with the balls of your feet on the edge, heels hanging off.',
            'Position the shoulder pads comfortably on your shoulders.',
            'Stand up straight to take the weight off the rack.',
            'Lower your heels below the platform level to feel a stretch in your calves.',
            'Push up onto your toes as high as possible, squeezing your calf muscles.',
            'Hold briefly at the top, then slowly lower back down.',
            'Keep your legs straight and avoid bending your knees during the movement.'
        ],
        videoUrl: 'https://blog.lafitness.com/2013/12/03/weight-machines-101-leg-machines-complete-leg-exercises-part-2/',
        source: 'la-fitness'
    },

    // ---- FUNCTIONAL ----
    {
        id: 'laf-017',
        name: 'trx suspension row',
        target: 'lats',
        secondaryMuscles: ['biceps', 'abs'],
        equipment: 'bodyweight',
        gifUrl: 'https://wger.de/media/exercise-images/181/Chin-ups-2.png',
        instructions: [
            'Grab the TRX handles and lean back with arms fully extended, body in a straight line.',
            'Walk your feet forward to increase difficulty, or backward to decrease it.',
            'Keep your core tight and body rigid like a plank.',
            'Pull your chest toward the handles by driving your elbows back.',
            'Squeeze your shoulder blades together at the top of the movement.',
            'Slowly lower yourself back to the starting position with control.',
            'Avoid letting your hips sag or pike during the movement.'
        ],
        videoUrl: 'https://welcome.lafitness.com/functional-training/',
        source: 'la-fitness'
    },
    {
        id: 'laf-018',
        name: 'battle ropes',
        target: 'delts',
        secondaryMuscles: ['abs', 'forearms'],
        equipment: 'bodyweight',
        gifUrl: 'https://wger.de/media/exercise-images/1639/8927346e-f5ca-4795-bdf1-5ac9309401e7.webp',
        instructions: [
            'Stand with feet shoulder-width apart, knees slightly bent, holding one end of the rope in each hand.',
            'Brace your core and keep your back straight.',
            'Alternately raise and lower each arm explosively to create waves in the rope.',
            'Keep the waves going consistently for the duration of each set.',
            'Maintain a slight squat position throughout the exercise.',
            'Breathe rhythmically and avoid holding your breath.',
            'For variation, try double waves (both arms together) or side-to-side slams.'
        ],
        videoUrl: 'https://welcome.lafitness.com/functional-training/',
        source: 'la-fitness'
    },

    // ---- CARDIO ----
    {
        id: 'laf-019',
        name: 'treadmill',
        target: 'quads',
        secondaryMuscles: ['hamstrings', 'calves'],
        equipment: 'cardio',
        gifUrl: 'https://wger.de/media/exercise-images/1615/7792295c-83b6-4ea8-9353-ce02f0ad2559.jpg',
        instructions: [
            'Step onto the side rails of the treadmill before starting it.',
            'Press Quick Start or select a program, then step onto the moving belt.',
            'Begin at a slow walking pace and gradually increase speed.',
            'Maintain an upright posture with your eyes forward, not looking down.',
            'Swing your arms naturally at your sides.',
            'To increase intensity, raise the incline or increase speed.',
            'Use the Cool Down button or gradually reduce speed before stepping off.'
        ],
        videoUrl: 'https://blog.lafitness.com/2014/07/22/how-to-use-the-4-most-popular-cardio-machines/',
        source: 'la-fitness'
    },
    {
        id: 'laf-020',
        name: 'elliptical',
        target: 'quads',
        secondaryMuscles: ['glutes', 'calves'],
        equipment: 'cardio',
        gifUrl: 'https://wger.de/media/exercise-images/113/Walking-lunges-1.png',
        instructions: [
            'Step onto the pedals and grip the stationary or moving handles.',
            'Press Quick Start or select a program to begin.',
            'Push the pedals in a smooth, elliptical motion using your legs.',
            'If using moving handles, push and pull in rhythm with your legs for a full-body workout.',
            'Keep your back straight and core engaged throughout.',
            'Adjust resistance to increase or decrease difficulty.',
            'Avoid leaning heavily on the handles — let your legs do the work.'
        ],
        videoUrl: 'https://blog.lafitness.com/2014/07/22/how-to-use-the-4-most-popular-cardio-machines/',
        source: 'la-fitness'
    },
    {
        id: 'laf-021',
        name: 'stair stepper',
        target: 'quads',
        secondaryMuscles: ['glutes', 'calves'],
        equipment: 'cardio',
        gifUrl: 'https://wger.de/media/exercise-images/191/Front-squat-1-857x1024.png',
        instructions: [
            'Step onto the pedals and lightly grip the side handles for balance.',
            'Press Quick Start or select a program to begin.',
            'Step in a steady, rhythmic motion as if climbing stairs.',
            'Keep your back straight and avoid leaning on the handles.',
            'Push through your full foot, not just your toes.',
            'Adjust the speed to match your fitness level.',
            'Use the Cool Down button to gradually reduce intensity before stepping off.'
        ],
        videoUrl: 'https://blog.lafitness.com/2014/07/22/how-to-use-the-4-most-popular-cardio-machines/',
        source: 'la-fitness'
    },
    {
        id: 'laf-022',
        name: 'stationary bike',
        target: 'quads',
        secondaryMuscles: ['hamstrings', 'calves'],
        equipment: 'cardio',
        gifUrl: 'https://wger.de/media/exercise-images/1620/edd40e39-e337-4460-a8dd-6127d40ddd16.jpeg',
        instructions: [
            'Adjust the seat height so your leg has a slight bend at the bottom of the pedal stroke.',
            'Sit on the seat and place your feet on the pedals, securing them with the straps if available.',
            'Press Quick Start or select a program to begin.',
            'Pedal at a steady cadence, keeping your knees tracking straight.',
            'Keep your back straight and core engaged, avoiding rocking side to side.',
            'Adjust resistance to increase or decrease difficulty.',
            'Cool down by reducing resistance and pedaling slowly for 2-3 minutes before stopping.'
        ],
        videoUrl: 'https://blog.lafitness.com/2014/07/22/how-to-use-the-4-most-popular-cardio-machines/',
        source: 'la-fitness'
    }
];

window.LA_FITNESS_EXERCISES = LA_FITNESS_EXERCISES;
