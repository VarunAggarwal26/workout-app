/* ============================================
   Interactive Body Map
   ============================================ */

const BodyMap = {
    selectedMuscle: null,

    init() {
        this.createBodyMapSVG();
        this.attachEventListeners();
    },

    createBodyMapSVG() {
        document.getElementById('body-map-front').innerHTML = this.getFrontSVG();
        document.getElementById('body-map-back').innerHTML  = this.getBackSVG();
        this.attachMuscleClickHandlers();
    },

    /* ─────────────────────────────────────────────────────────────
       FRONT VIEW  (viewBox 0 0 300 700)
       Anatomically proportioned using 7.5-head canon.
       Center line x=150. Shoulders ~x:38-262. Hips ~x:108-192.
       Layers: silhouette → structural → muscles → details → labels
    ───────────────────────────────────────────────────────────── */
    getFrontSVG() {
        return `
        <svg viewBox="0 0 300 700" xmlns="http://www.w3.org/2000/svg"
             class="body-svg" role="img" aria-label="Front body muscle map">

          <!-- ══ Full-body silhouette ══ -->
          <path d="M150,8 C170,8 178,20 180,35 C182,50 178,65 172,78
                   C195,78 228,82 248,100 C268,118 272,148 260,170
                   C254,182 246,190 240,196 C248,216 252,250 248,280
                   C244,310 236,340 230,355 L230,360
                   C226,362 222,365 220,370
                   C218,360 210,348 200,340
                   C196,336 182,336 170,340 C165,346 160,354 157,362
                   L155,370 C155,400 156,440 154,480
                   C152,500 148,510 146,520 C144,540 140,570 136,600
                   C134,620 130,640 126,660 L180,660
                   C178,640 176,620 174,600 C170,570 166,540 164,520
                   C162,510 158,500 156,480 C154,440 155,400 155,370
                   L157,362 C160,354 165,346 170,340
                   C182,336 196,336 200,340 C210,348 218,360 220,370
                   L222,365 C226,362 230,360 230,355
                   C236,340 244,310 248,280 C252,250 248,216 240,196
                   C246,190 254,182 260,170 C272,148 268,118 248,100
                   C228,82 195,78 172,78 C178,65 182,50 180,35
                   C178,20 170,8 150,8 Z"
                class="body-silhouette"/>
          <path d="M150,8 C130,8 122,20 120,35 C118,50 122,65 128,78
                   C105,78 72,82 52,100 C32,118 28,148 40,170
                   C46,182 54,190 60,196 C52,216 48,250 52,280
                   C56,310 64,340 70,355 L70,360
                   C74,362 78,365 80,370
                   C82,360 90,348 100,340
                   C104,336 118,336 130,340 C135,346 140,354 143,362
                   L145,370 C145,400 144,440 146,480
                   C148,500 152,510 154,520 C156,540 160,570 164,600
                   C166,620 170,640 174,660 L120,660
                   C122,640 124,620 126,600 C130,570 134,540 136,520
                   C138,510 142,500 144,480 C146,440 145,400 145,370
                   L143,362 C140,354 135,346 130,340
                   C118,336 104,336 100,340 C90,348 82,360 80,370
                   L78,365 C74,362 70,360 70,355
                   C64,340 56,310 52,280 C48,250 52,216 60,196
                   C54,190 46,182 40,170 C28,148 32,118 52,100
                   C72,82 105,78 128,78 C122,65 118,50 120,35
                   C122,20 130,8 150,8 Z"
                class="body-silhouette"/>

          <!-- ══ Structural / non-clickable parts ══ -->
          <!-- Head – oval with jaw -->
          <path d="M150,8 C172,8 182,22 182,42 C182,58 176,70 168,78
                   C162,84 156,86 150,86 C144,86 138,84 132,78
                   C124,70 118,58 118,42 C118,22 128,8 150,8 Z"
                class="body-part-outline"/>
          <!-- Neck -->
          <path d="M138,86 C136,92 134,98 132,105 L168,105
                   C166,98 164,92 162,86 Z"
                class="body-part-outline"/>
          <!-- Pelvis / groin connector -->
          <path d="M118,310 C124,326 135,340 145,350
                   L155,350 C165,340 176,326 182,310 Z"
                class="body-part-outline"/>
          <!-- Kneecaps -->
          <path d="M100,488 C100,480 108,474 118,474 C128,474 136,480 136,488
                   C136,496 128,500 118,500 C108,500 100,496 100,488 Z"
                class="body-part-outline"/>
          <path d="M164,488 C164,480 172,474 182,474 C192,474 200,480 200,488
                   C200,496 192,500 182,500 C172,500 164,496 164,488 Z"
                class="body-part-outline"/>
          <!-- Feet -->
          <path d="M96,648 C94,656 98,666 112,668 C126,670 136,664 138,656
                   C140,648 134,642 120,640 C106,640 98,642 96,648 Z"
                class="body-part-outline"/>
          <path d="M162,648 C160,642 166,640 180,640 C194,640 200,648 202,656
                   C204,664 194,670 180,668 C166,666 160,656 162,648 Z"
                class="body-part-outline"/>
          <!-- Hands -->
          <path d="M30,362 C22,358 16,364 14,374 C12,384 14,396 20,400
                   C26,404 34,400 36,390 C38,380 36,366 30,362 Z"
                class="body-part-outline"/>
          <path d="M270,362 C278,358 284,364 286,374 C288,384 286,396 280,400
                   C274,404 266,400 264,390 C262,380 264,366 270,362 Z"
                class="body-part-outline"/>

          <!-- ══ Muscle regions ══ -->

          <!-- Left Shoulder (Deltoid) -->
          <path d="M132,105 C118,97 88,100 62,118
                   C44,132 38,158 48,178
                   C56,192 72,190 82,182
                   C90,174 94,156 100,140
                   C106,124 116,112 132,105 Z"
                class="muscle-region" data-muscle="shoulders" aria-label="Left Shoulder"/>
          <!-- Right Shoulder (Deltoid) -->
          <path d="M168,105 C182,97 212,100 238,118
                   C256,132 262,158 252,178
                   C244,192 228,190 218,182
                   C210,174 206,156 200,140
                   C194,124 184,112 168,105 Z"
                class="muscle-region" data-muscle="shoulders" aria-label="Right Shoulder"/>

          <!-- Left Chest (Pectoral) -->
          <path d="M132,105 C138,108 144,114 150,122
                   L150,210
                   C138,220 118,216 104,200
                   C92,186 88,166 92,148
                   C96,134 110,118 120,110
                   C126,106 130,105 132,105 Z"
                class="muscle-region" data-muscle="chest" aria-label="Left Chest"/>
          <!-- Right Chest (Pectoral) -->
          <path d="M150,122 C156,114 162,108 168,105
                   C170,105 174,106 180,110
                   C190,118 204,134 208,148
                   C212,166 208,186 196,200
                   C182,216 162,220 150,210 Z"
                class="muscle-region" data-muscle="chest" aria-label="Right Chest"/>

          <!-- Abs -->
          <path d="M120,210
                   C130,218 140,222 150,222
                   C160,222 170,218 180,210
                   L184,310
                   C176,322 164,328 150,328
                   C136,328 124,322 116,310 Z"
                class="muscle-region" data-muscle="abs" aria-label="Abs"/>

          <!-- Left Bicep -->
          <path d="M48,178 C38,196 32,224 40,256
                   C44,268 54,276 66,272
                   L76,256
                   C82,234 86,210 90,182
                   C82,178 66,176 56,176
                   C52,176 50,177 48,178 Z"
                class="muscle-region" data-muscle="biceps" aria-label="Left Bicep"/>
          <!-- Right Bicep -->
          <path d="M252,178 C262,196 268,224 260,256
                   C256,268 246,276 234,272
                   L224,256
                   C218,234 214,210 210,182
                   C218,178 234,176 244,176
                   C248,176 250,177 252,178 Z"
                class="muscle-region" data-muscle="biceps" aria-label="Right Bicep"/>

          <!-- Left Forearm -->
          <path d="M38,258 C30,284 24,320 26,356
                   L60,356 C66,320 72,284 74,258 Z"
                class="muscle-region" data-muscle="forearms" aria-label="Left Forearm"/>
          <!-- Right Forearm -->
          <path d="M262,258 C270,284 276,320 274,356
                   L240,356 C234,320 228,284 226,258 Z"
                class="muscle-region" data-muscle="forearms" aria-label="Right Forearm"/>

          <!-- Left Quad -->
          <path d="M118,350 C128,344 138,344 148,350
                   C150,384 150,430 146,470
                   C138,482 122,482 112,470
                   C104,444 104,400 118,350 Z"
                class="muscle-region" data-muscle="quads" aria-label="Left Quad"/>
          <!-- Right Quad -->
          <path d="M152,350 C162,344 172,344 182,350
                   C196,400 196,444 188,470
                   C178,482 162,482 154,470
                   C150,430 150,384 152,350 Z"
                class="muscle-region" data-muscle="quads" aria-label="Right Quad"/>

          <!-- Left Calf -->
          <path d="M102,506 C94,526 90,558 92,586
                   C94,610 100,634 108,648
                   L138,646
                   C142,628 144,604 144,582
                   C144,556 142,530 136,506 Z"
                class="muscle-region" data-muscle="calves" aria-label="Left Calf"/>
          <!-- Right Calf -->
          <path d="M164,506 C158,530 156,556 156,582
                   C156,604 158,628 162,646
                   L192,648
                   C200,634 206,610 208,586
                   C210,558 206,526 198,506 Z"
                class="muscle-region" data-muscle="calves" aria-label="Right Calf"/>

          <!-- ══ Muscle detail lines ══ -->
          <!-- Chest separation lines -->
          <path d="M108,160 C120,180 136,195 150,200" class="muscle-detail"/>
          <path d="M192,160 C180,180 164,195 150,200" class="muscle-detail"/>
          <!-- Abs – linea alba -->
          <path d="M150,222 L150,328" class="muscle-detail"/>
          <!-- Abs – tendinous inscriptions -->
          <path d="M122,248 C132,244 142,243 150,243 C158,243 168,244 178,248" class="muscle-detail"/>
          <path d="M120,274 C130,270 140,269 150,269 C160,269 170,270 180,274" class="muscle-detail"/>
          <path d="M118,298 C128,294 140,293 150,293 C160,293 172,294 182,298" class="muscle-detail"/>
          <!-- Quad detail – rectus femoris line -->
          <path d="M130,370 C132,410 132,440 134,468" class="muscle-detail"/>
          <path d="M170,370 C168,410 168,440 166,468" class="muscle-detail"/>
          <!-- Deltoid head separation -->
          <path d="M80,130 C88,145 92,160 90,178" class="muscle-detail"/>
          <path d="M220,130 C212,145 208,160 210,178" class="muscle-detail"/>
          <!-- Calf – gastrocnemius heads -->
          <path d="M118,510 C116,540 116,570 120,600" class="muscle-detail"/>
          <path d="M182,510 C184,540 184,570 180,600" class="muscle-detail"/>

          <!-- ══ Labels ══ -->
          <text x="62"  y="148" class="muscle-label" text-anchor="middle">Delts</text>
          <text x="238" y="148" class="muscle-label" text-anchor="middle">Delts</text>
          <text x="122" y="168" class="muscle-label" text-anchor="middle">Chest</text>
          <text x="178" y="168" class="muscle-label" text-anchor="middle">Chest</text>
          <text x="150" y="280" class="muscle-label" text-anchor="middle">Abs</text>
          <text x="56"  y="224" class="muscle-label" text-anchor="middle">Biceps</text>
          <text x="244" y="224" class="muscle-label" text-anchor="middle">Biceps</text>
          <text x="44"  y="314" class="muscle-label" text-anchor="middle">Forearm</text>
          <text x="256" y="314" class="muscle-label" text-anchor="middle">Forearm</text>
          <text x="128" y="420" class="muscle-label" text-anchor="middle">Quads</text>
          <text x="172" y="420" class="muscle-label" text-anchor="middle">Quads</text>
          <text x="114" y="576" class="muscle-label" text-anchor="middle">Calves</text>
          <text x="186" y="576" class="muscle-label" text-anchor="middle">Calves</text>
        </svg>`;
    },

    /* ─────────────────────────────────────────────────────────────
       BACK VIEW  (viewBox 0 0 300 700)
       Anatomically proportioned. Traps form diamond between neck
       and shoulder blades. Lats fan outward from spine. Glutes
       rounded; hamstrings taper to the knee.
    ───────────────────────────────────────────────────────────── */
    getBackSVG() {
        return `
        <svg viewBox="0 0 300 700" xmlns="http://www.w3.org/2000/svg"
             class="body-svg" role="img" aria-label="Back body muscle map">

          <!-- ══ Full-body silhouette ══ -->
          <path d="M150,8 C170,8 178,20 180,35 C182,50 178,65 172,78
                   C195,78 228,82 248,100 C268,118 272,148 260,170
                   C254,182 246,190 240,196 C248,216 252,250 248,280
                   C244,310 236,340 230,355 L230,360
                   C226,362 222,365 220,370
                   C218,360 210,348 200,340
                   C196,336 182,336 170,340 C165,346 160,354 157,362
                   L155,370 C155,400 156,440 154,480
                   C152,500 148,510 146,520 C144,540 140,570 136,600
                   C134,620 130,640 126,660 L180,660
                   C178,640 176,620 174,600 C170,570 166,540 164,520
                   C162,510 158,500 156,480 C154,440 155,400 155,370
                   L157,362 C160,354 165,346 170,340
                   C182,336 196,336 200,340 C210,348 218,360 220,370
                   L222,365 C226,362 230,360 230,355
                   C236,340 244,310 248,280 C252,250 248,216 240,196
                   C246,190 254,182 260,170 C272,148 268,118 248,100
                   C228,82 195,78 172,78 C178,65 182,50 180,35
                   C178,20 170,8 150,8 Z"
                class="body-silhouette"/>
          <path d="M150,8 C130,8 122,20 120,35 C118,50 122,65 128,78
                   C105,78 72,82 52,100 C32,118 28,148 40,170
                   C46,182 54,190 60,196 C52,216 48,250 52,280
                   C56,310 64,340 70,355 L70,360
                   C74,362 78,365 80,370
                   C82,360 90,348 100,340
                   C104,336 118,336 130,340 C135,346 140,354 143,362
                   L145,370 C145,400 144,440 146,480
                   C148,500 152,510 154,520 C156,540 160,570 164,600
                   C166,620 170,640 174,660 L120,660
                   C122,640 124,620 126,600 C130,570 134,540 136,520
                   C138,510 142,500 144,480 C146,440 145,400 145,370
                   L143,362 C140,354 135,346 130,340
                   C118,336 104,336 100,340 C90,348 82,360 80,370
                   L78,365 C74,362 70,360 70,355
                   C64,340 56,310 52,280 C48,250 52,216 60,196
                   C54,190 46,182 40,170 C28,148 32,118 52,100
                   C72,82 105,78 128,78 C122,65 118,50 120,35
                   C122,20 130,8 150,8 Z"
                class="body-silhouette"/>

          <!-- ══ Structural / non-clickable parts ══ -->
          <!-- Head – back of skull (rounder, no jaw) -->
          <path d="M150,8 C174,8 184,24 184,44 C184,62 176,76 166,82
                   C160,86 156,88 150,88 C144,88 140,86 134,82
                   C124,76 116,62 116,44 C116,24 126,8 150,8 Z"
                class="body-part-outline"/>
          <!-- Neck -->
          <path d="M138,88 C136,94 134,100 132,105 L168,105
                   C166,100 164,94 162,88 Z"
                class="body-part-outline"/>
          <!-- Pelvis / sacrum connector -->
          <path d="M118,310 C124,326 135,340 145,350
                   L155,350 C165,340 176,326 182,310 Z"
                class="body-part-outline"/>
          <!-- Kneecaps (back of knee) -->
          <path d="M102,488 C102,480 108,476 118,476 C128,476 134,480 134,488
                   C134,496 128,500 118,500 C108,500 102,496 102,488 Z"
                class="body-part-outline"/>
          <path d="M166,488 C166,480 172,476 182,476 C192,476 198,480 198,488
                   C198,496 192,500 182,500 C172,500 166,496 166,488 Z"
                class="body-part-outline"/>
          <!-- Feet (heel view) -->
          <path d="M98,648 C96,656 100,666 114,668 C128,670 138,664 140,656
                   C142,648 136,642 122,640 C108,640 100,642 98,648 Z"
                class="body-part-outline"/>
          <path d="M160,648 C158,642 164,640 178,640 C192,640 198,648 200,656
                   C202,664 192,670 178,668 C164,666 158,656 160,648 Z"
                class="body-part-outline"/>
          <!-- Hands (back of hand) -->
          <path d="M30,362 C22,358 16,364 14,374 C12,384 14,396 20,400
                   C26,404 34,400 36,390 C38,380 36,366 30,362 Z"
                class="body-part-outline"/>
          <path d="M270,362 C278,358 284,364 286,374 C288,384 286,396 280,400
                   C274,404 266,400 264,390 C262,380 264,366 270,362 Z"
                class="body-part-outline"/>

          <!-- ══ Muscle regions ══ -->

          <!-- Rear Left Shoulder (Deltoid) -->
          <path d="M132,105 C118,97 88,100 62,118
                   C44,132 38,158 48,178
                   C56,192 72,190 82,182
                   C90,174 94,156 100,140
                   C106,124 116,112 132,105 Z"
                class="muscle-region" data-muscle="shoulders" aria-label="Rear Left Deltoid"/>
          <!-- Rear Right Shoulder (Deltoid) -->
          <path d="M168,105 C182,97 212,100 238,118
                   C256,132 262,158 252,178
                   C244,192 228,190 218,182
                   C210,174 206,156 200,140
                   C194,124 184,112 168,105 Z"
                class="muscle-region" data-muscle="shoulders" aria-label="Rear Right Deltoid"/>

          <!-- Upper Back (Trapezius) – diamond/kite -->
          <path d="M132,105 C138,102 144,100 150,100
                   C156,100 162,102 168,105
                   C184,118 196,140 200,160
                   C186,170 168,176 150,176
                   C132,176 114,170 100,160
                   C104,140 116,118 132,105 Z"
                class="muscle-region" data-muscle="back" aria-label="Trapezius"/>

          <!-- Lats & Lower Back -->
          <path d="M100,160 C114,170 132,176 150,176
                   C168,176 186,170 200,160
                   C208,180 212,204 210,230
                   C206,256 198,284 188,310
                   L112,310
                   C102,284 94,256 90,230
                   C88,204 92,180 100,160 Z"
                class="muscle-region" data-muscle="back" aria-label="Lats / Lower Back"/>

          <!-- Left Tricep -->
          <path d="M48,178 C38,196 32,224 40,256
                   C44,268 54,276 66,272
                   L76,256
                   C82,234 86,210 90,182
                   C82,178 66,176 56,176
                   C52,176 50,177 48,178 Z"
                class="muscle-region" data-muscle="triceps" aria-label="Left Tricep"/>
          <!-- Right Tricep -->
          <path d="M252,178 C262,196 268,224 260,256
                   C256,268 246,276 234,272
                   L224,256
                   C218,234 214,210 210,182
                   C218,178 234,176 244,176
                   C248,176 250,177 252,178 Z"
                class="muscle-region" data-muscle="triceps" aria-label="Right Tricep"/>

          <!-- Left Forearm -->
          <path d="M38,258 C30,284 24,320 26,356
                   L60,356 C66,320 72,284 74,258 Z"
                class="muscle-region" data-muscle="forearms" aria-label="Left Forearm"/>
          <!-- Right Forearm -->
          <path d="M262,258 C270,284 276,320 274,356
                   L240,356 C234,320 228,284 226,258 Z"
                class="muscle-region" data-muscle="forearms" aria-label="Right Forearm"/>

          <!-- Left Glute -->
          <path d="M118,350 C128,344 140,344 150,350
                   C150,378 148,406 144,430
                   C136,442 120,442 110,430
                   C102,410 104,380 118,350 Z"
                class="muscle-region" data-muscle="glutes" aria-label="Left Glute"/>
          <!-- Right Glute -->
          <path d="M150,350 C160,344 172,344 182,350
                   C196,380 198,410 190,430
                   C180,442 164,442 156,430
                   C152,406 150,378 150,350 Z"
                class="muscle-region" data-muscle="glutes" aria-label="Right Glute"/>

          <!-- Left Hamstring -->
          <path d="M108,432 C118,440 132,442 144,432
                   L142,480 C134,490 120,490 110,480
                   C104,466 104,448 108,432 Z"
                class="muscle-region" data-muscle="hamstrings" aria-label="Left Hamstring"/>
          <!-- Right Hamstring -->
          <path d="M156,432 C168,442 182,440 192,432
                   C196,448 196,466 190,480
                   C180,490 166,490 158,480
                   L156,432 Z"
                class="muscle-region" data-muscle="hamstrings" aria-label="Right Hamstring"/>

          <!-- Left Calf -->
          <path d="M102,506 C94,526 90,558 92,586
                   C94,610 100,634 108,648
                   L138,646
                   C142,628 144,604 144,582
                   C144,556 142,530 136,506 Z"
                class="muscle-region" data-muscle="calves" aria-label="Left Calf"/>
          <!-- Right Calf -->
          <path d="M164,506 C158,530 156,556 156,582
                   C156,604 158,628 162,646
                   L192,648
                   C200,634 206,610 208,586
                   C210,558 206,526 198,506 Z"
                class="muscle-region" data-muscle="calves" aria-label="Right Calf"/>

          <!-- ══ Muscle detail lines ══ -->
          <!-- Trap diamond – fiber directions -->
          <path d="M120,120 C130,130 140,138 150,140" class="muscle-detail"/>
          <path d="M180,120 C170,130 160,138 150,140" class="muscle-detail"/>
          <!-- Spine line through lats -->
          <path d="M150,176 L150,310" class="muscle-detail"/>
          <!-- Lat fiber direction -->
          <path d="M120,200 C130,210 140,215 150,218" class="muscle-detail"/>
          <path d="M180,200 C170,210 160,215 150,218" class="muscle-detail"/>
          <!-- Erector spinae columns -->
          <path d="M142,200 C140,240 140,270 138,310" class="muscle-detail"/>
          <path d="M158,200 C160,240 160,270 162,310" class="muscle-detail"/>
          <!-- Tricep head separation -->
          <path d="M60,200 C62,220 64,240 64,258" class="muscle-detail"/>
          <path d="M240,200 C238,220 236,240 236,258" class="muscle-detail"/>
          <!-- Glute medius line -->
          <path d="M118,358 C128,366 140,370 150,370" class="muscle-detail"/>
          <path d="M182,358 C172,366 160,370 150,370" class="muscle-detail"/>
          <!-- Hamstring split (biceps femoris vs semimembranosus) -->
          <path d="M126,436 C126,452 126,468 126,480" class="muscle-detail"/>
          <path d="M174,436 C174,452 174,468 174,480" class="muscle-detail"/>
          <!-- Calf gastrocnemius heads -->
          <path d="M118,510 C116,540 116,570 120,600" class="muscle-detail"/>
          <path d="M182,510 C184,540 184,570 180,600" class="muscle-detail"/>

          <!-- ══ Labels ══ -->
          <text x="62"  y="148" class="muscle-label" text-anchor="middle">Delts</text>
          <text x="238" y="148" class="muscle-label" text-anchor="middle">Delts</text>
          <text x="150" y="140" class="muscle-label" text-anchor="middle">Traps</text>
          <text x="150" y="240" class="muscle-label" text-anchor="middle">Lats</text>
          <text x="56"  y="224" class="muscle-label" text-anchor="middle">Triceps</text>
          <text x="244" y="224" class="muscle-label" text-anchor="middle">Triceps</text>
          <text x="44"  y="314" class="muscle-label" text-anchor="middle">Forearm</text>
          <text x="256" y="314" class="muscle-label" text-anchor="middle">Forearm</text>
          <text x="128" y="396" class="muscle-label" text-anchor="middle">Glutes</text>
          <text x="172" y="396" class="muscle-label" text-anchor="middle">Glutes</text>
          <text x="124" y="462" class="muscle-label" text-anchor="middle">Hams</text>
          <text x="176" y="462" class="muscle-label" text-anchor="middle">Hams</text>
          <text x="114" y="576" class="muscle-label" text-anchor="middle">Calves</text>
          <text x="186" y="576" class="muscle-label" text-anchor="middle">Calves</text>
        </svg>`;
    },

    attachEventListeners() {
        document.getElementById('clear-selection').addEventListener('click', () => this.clearSelection());
    },

    // Event delegation — one listener per container
    attachMuscleClickHandlers() {
        ['body-map-front', 'body-map-back'].forEach(id => {
            document.getElementById(id).addEventListener('click', (e) => {
                const region = e.target.closest('.muscle-region');
                if (region) {
                    this.selectMuscle(region.getAttribute('data-muscle'));
                }
            });
        });
    },

    async selectMuscle(muscle) {
        if (!muscle) return;

        this.selectedMuscle = muscle;
        this.highlightMuscle(muscle);

        const muscleName = Utils.capitalize(muscle);
        document.getElementById('selected-muscle-name').textContent = `${muscleName} Exercises`;

        const exercisesSection = document.getElementById('selected-exercises');
        exercisesSection.classList.remove('hidden');

        const exerciseGrid = document.getElementById('exercise-grid');
        exerciseGrid.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading exercises...</p></div>';

        try {
            const exercises = await API.getExercisesByMuscle(muscle);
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

    highlightMuscle(muscle) {
        document.querySelectorAll('.muscle-region').forEach(r => r.classList.remove('selected'));
        document.querySelectorAll(`.muscle-region[data-muscle="${muscle}"]`).forEach(r => r.classList.add('selected'));
    },

    clearSelection() {
        this.selectedMuscle = null;
        document.querySelectorAll('.muscle-region').forEach(r => r.classList.remove('selected'));
        document.getElementById('selected-exercises').classList.add('hidden');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    BodyMap.init();
});

window.BodyMap = BodyMap;
