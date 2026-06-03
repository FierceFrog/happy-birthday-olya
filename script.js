document.addEventListener('DOMContentLoaded', () => {
    // 1. MORPHING TEXT LOOP (Infinite wishes)
    const wishes = [
        "всесвіту щастя",
        "міцного здоров'я",
        "шаленого успіху",
        "незабутніх подорожей",
        "діточок як на небі зірочок",
        "гармонії та миру в душі",
        "вірних та щирих друзів",
        "здійснення всіх мрій",
        "натхнення кожного дня",
        "кохання, що окрилює",
        "моря незабутніх емоцій",
        "сонячного настрою",
        "безмежного натхнення",
        "творчого злету",
        "сміливих планів",
        "переможних результатів",
        "яскравих вражень",
        "теплих зустрічей",
        "затишних вечорів",
        "світлих думок",
        "впевненості у майбутньому",
        "нових відкриттів",
        "душевного спокою",
        "досягнення вершин",
        "шаленої енергії",
        "незламної віри",
        "оптимізму та посмішок",
        "втілення геніальних ідей",
        "внутрішньої сили",
        "великих звершень",
        "захоплюючих пригод",
        "гармонійних стосунків",
        "фінансової свободи",
        "кар'єрного зростання",
        "кожного дня як свята",
        "свіжих перспектив",
        "дивовижних збігів",
        "емоційної рівноваги",
        "насичених вихідних",
        "щирих посмішок перехожих",
        "мудрості та терпіння",
        "радості від дрібниць",
        "святкового настрою",
        "бадьорості кожного ранку",
        "міцного сну та відпочинку",
        "гарного самопочуття",
        "віри у власні сили",
        "легкості у справах",
        "підтримки близьких",
        "натхненних розмов",
        "цікавих знайомств",
        "яскравих світанків",
        "магічних заходів сонця",
        "неймовірних досягнень",
        "чистих життєвих доріг",
        "щасливих моментів",
        "впевнених кроків вперед",
        "безхмарного неба",
        "добра навколо тебе",
        "чистої та щирої любові",
        "благополуччя у всьому",
        "чудового настрою",
        "успіху в усіх починаннях",
        "натхнення від природи",
        "цікавих книжок та фільмів",
        "музики, що надихає",
        "теплих обіймів",
        "приємних сюрпризів",
        "вдячності за кожен день",
        "нових хобі та захоплень",
        "смачної кави зранку",
        "веселого сміху навколо",
        "натхненної праці",
        "легкого вирішення завдань",
        "комфорту та затишку в домі",
        "краси в кожній деталі",
        "гармонії з собою",
        "свободи вибору",
        "сміливості мріяти масштабно",
        "невичерпного оптимізму",
        "чудових новин",
        "приємних подорожей світом",
        "натхнення від мистецтва",
        "перемог над труднощами",
        "вірності своїм принципам",
        "збереження внутрішнього світла",
        "приємного спілкування",
        "впевненого лідерства",
        "натхненних ранків",
        "дивовижних відкриттів у собі",
        "поваги від колег та друзів",
        "життєвого балансу",
        "енергії для спорту та руху",
        "цікавих подорожей новими містами",
        "спокою в серці",
        "світла в очах",
        "бажання творити добро",
        "щасливих випадковостей",
        "завжди гарної погоди в душі",
        "насиченого та красивого життя",
        "сили втілювати мрії",
        "невичерпного джерела радості"
    ];

    let wishIndex = 0;
    const morphingTextEl = document.getElementById('morphingText');

    function cycleWishes() {
        if (!morphingTextEl) return;
        
        // Step 1: Add transition class (blur and fade out)
        morphingTextEl.classList.add('changing');
        
        // Step 2: After transition animation completes (500ms), change text and fade back in
        setTimeout(() => {
            wishIndex = (wishIndex + 1) % wishes.length;
            morphingTextEl.textContent = wishes[wishIndex];
            morphingTextEl.classList.remove('changing');
        }, 500);
    }

    // Run wish cycle every 3 seconds
    setInterval(cycleWishes, 3000);

    // Scroll Indicator Click (Custom slow smooth scroll to wishes section)
    const scrollIndicator = document.getElementById('scrollIndicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const wishesSection = document.getElementById('wishes');
            if (wishesSection) {
                smoothScrollTo(wishesSection, 800); // 800ms quick but smooth scroll
            }
        });
    }

    function smoothScrollTo(element, duration) {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    }


    // 2. 3D TILT EFFECT FOR GALLERY CARDS AND ENVELOPE
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        const inner = card.querySelector('.card-inner') || card.querySelector('.envelope');
        
        card.addEventListener('mousemove', (e) => {
            if (!inner) return;
            
            // Skip tilt effect on touch/mobile devices to prevent tap alignment issues
            if (window.innerWidth <= 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)) {
                return;
            }
            
            // Disable tilt if the envelope is open to keep the text stable and avoid layout conflicts
            if (inner.classList.contains('open')) {
                inner.style.transform = '';
                inner.style.transition = '';
                return;
            }
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within element
            const y = e.clientY - rect.top;  // y position within element
            
            // Calculate tilt based on cursor position relative to card center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 15; // Max 15 degrees tilt
            const rotateY = ((x - centerX) / centerX) * 15;
            
            inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            inner.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            if (!inner) return;
            
            // Skip tilt reset on touch/mobile devices
            if (window.innerWidth <= 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)) {
                return;
            }
            
            // If the envelope is open, do not override the transform state
            if (inner.classList.contains('open')) {
                inner.style.transform = '';
                inner.style.transition = '';
                return;
            }
            
            // Smoothly reset tilt back to normal
            inner.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
            inner.style.transition = 'transform 0.5s ease';
        });
    });


    // 3. ENVELOPE INTERACTION (Open / Close letter)
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    const emmyCompanion = document.getElementById('emmyCompanion');
    const emmyBubble = document.getElementById('emmyBubble');

    if (envelope) {
        envelope.addEventListener('click', (e) => {
            // Check if user clicked the envelope or the seal
            // We toggle open state on envelope click
            envelope.classList.toggle('open');
            
            // If opened, trigger a small confetti spray and make Emmy bark!
            if (envelope.classList.contains('open')) {
                triggerEnvelopeConfetti();
                
                // Smoothly scroll the envelope to the center of the viewport
                setTimeout(() => {
                    envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 200);
                
                // Make Emmy bark when popping out
                if (emmyBubble && emmyCompanion) {
                    emmyBubble.textContent = "Гав!";
                    emmyBubble.classList.add('active');
                    if (emmyCompanion.bubbleTimeout) clearTimeout(emmyCompanion.bubbleTimeout);
                    emmyCompanion.bubbleTimeout = setTimeout(() => {
                        emmyBubble.classList.remove('active');
                    }, 2500);
                }
            } else {
                // Hide bubble if envelope is closed
                if (emmyBubble) {
                    emmyBubble.classList.remove('active');
                }
            }
        });
    }

    if (letterContent) {
        letterContent.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent closing when interacting with letter text
        });
    }

    // Emmy the Pomeranian Interactive Barking Logic
    if (emmyCompanion && emmyBubble) {
        emmyCompanion.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent envelope from closing
            
            // Dog sounds (no emojis, only dog language + 'meow' joke)
            const phrases = [
                "Гав!",
                "Ррр...",
                "Тяф!",
                "Гав-гав!",
                "Ррр-гав!",
                "Тяф-тяф!",
                "Мяу?",
                "Вуф!"
            ];
            
            // Select new random phrase
            let newPhrase;
            do {
                newPhrase = phrases[Math.floor(Math.random() * phrases.length)];
            } while (newPhrase === emmyBubble.textContent);
            
            emmyBubble.textContent = newPhrase;
            
            // Show speech bubble
            emmyBubble.classList.add('active');
            
            // Reset hide timeout
            if (emmyCompanion.bubbleTimeout) {
                clearTimeout(emmyCompanion.bubbleTimeout);
            }
            
            emmyCompanion.bubbleTimeout = setTimeout(() => {
                emmyBubble.classList.remove('active');
            }, 2500);
        });
    }

    function triggerEnvelopeConfetti() {
        if (typeof confetti === 'undefined') return;
        
        // Delicate golden and pink sparkles shooting from the envelope position
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#f59e0b', '#ec4899', '#fef08a', '#ffffff']
        });
    }


    // 4. CELEBRATION TRIGGER (Big Confetti Button)
    const celebrateBtn = document.getElementById('celebrateBtn');
    const wishModal = document.getElementById('wishModal');
    const closeWishBtn = document.getElementById('closeWishBtn');

    if (celebrateBtn) {
        celebrateBtn.addEventListener('click', () => {
            triggerMegaCelebration();
            
            // Open the wish easter egg modal after a tiny delay
            setTimeout(() => {
                if (wishModal) {
                    wishModal.classList.add('active');
                }
            }, 600); // 600ms delay to let the initial confetti fly
        });
    }

    if (closeWishBtn && wishModal) {
        closeWishBtn.addEventListener('click', () => {
            wishModal.classList.remove('active');
        });
        
        // Also close the modal if they click on the overlay backdrop
        wishModal.addEventListener('click', (e) => {
            if (e.target === wishModal) {
                wishModal.classList.remove('active');
            }
        });
    }

    function triggerMegaCelebration() {
        if (typeof confetti === 'undefined') return;

        // Sound effect (optional if audio is active, otherwise just visual celebration)
        // Fire custom color confetti from multiple angles for a premium feel

        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        // Interval shooting confetti from corners
        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            // Premium colors: Gold, Purple, Pink, Champagne, Blue
            const premiumColors = ['#f59e0b', '#8b5cf6', '#ec4899', '#fef08a', '#3b82f6'];

            // Left side cannon
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: premiumColors
            }));
            
            // Right side cannon
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: premiumColors
            }));
        }, 250);

        // One massive burst in the center instantly
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#8b5cf6', '#ec4899', '#fef08a', '#ffffff']
        });
    }


    // 5. FLOATING AUDIO CONTROLLER (Minimal Ambient Music)
    const audioBtn = document.getElementById('audioBtn');
    const bgMusic = document.getElementById('bgMusic');
    const equalizer = document.getElementById('equalizer');
    const audioText = document.getElementById('audioText');

    if (bgMusic) {
        bgMusic.volume = 0.15; // Set default ambient volume to 15% (0.15) to keep it soft
    }

    let fadeInterval = null;

    function fadeAudio(targetVolume, duration, onComplete) {
        if (!bgMusic) return;
        clearInterval(fadeInterval);
        
        const startVolume = bgMusic.volume;
        const volumeDifference = targetVolume - startVolume;
        const steps = 30; // 30 frames of volume transition
        const stepTime = duration / steps;
        let currentStep = 0;
        
        fadeInterval = setInterval(() => {
            currentStep++;
            let nextVolume = startVolume + (volumeDifference * (currentStep / steps));
            
            // Safety bounds check
            if (nextVolume < 0) nextVolume = 0;
            if (nextVolume > 1) nextVolume = 1;
            
            bgMusic.volume = nextVolume;
            
            if (currentStep >= steps) {
                clearInterval(fadeInterval);
                bgMusic.volume = targetVolume;
                if (onComplete) onComplete();
            }
        }, stepTime);
    }

    if (audioBtn && bgMusic) {
        audioBtn.addEventListener('click', () => {
            const isPlaying = audioBtn.classList.contains('playing');
            
            if (!isPlaying) {
                // User clicked Play
                audioBtn.classList.add('playing');
                audioText.textContent = "Pause Music";
                
                if (!bgMusic.paused) {
                    // Audio is already playing (e.g., in a fade-out state), just fade it back up
                    fadeAudio(0.15, 1200);
                } else {
                    bgMusic.volume = 0;
                    bgMusic.play().then(() => {
                        fadeAudio(0.15, 1200); // Fade in to 15% over 1.2 seconds
                    }).catch(err => {
                        console.error("Audio playback blocked or failed:", err);
                        audioBtn.classList.remove('playing');
                        audioText.textContent = "Play Music";
                    });
                }
            } else {
                // User clicked Pause
                audioBtn.classList.remove('playing');
                audioText.textContent = "Play Music";
                
                fadeAudio(0, 600, () => {
                    // Double check if player state wasn't toggled back during the fade-out
                    if (!audioBtn.classList.contains('playing')) {
                        bgMusic.pause();
                    }
                });
            }
        });
    }

    // 6. GLOBAL CLICK LISTENER (Close envelope when clicking outside of it)
    document.addEventListener('click', (e) => {
        const envelope = document.getElementById('envelope');
        const letterContent = document.getElementById('letterContent');
        
        if (!envelope || !envelope.classList.contains('open')) return;
        
        // If the click target is the letter itself, do nothing
        if (letterContent && letterContent.contains(e.target)) return;
        
        // If the click target is NOT the envelope, close it
        if (!envelope.contains(e.target)) {
            envelope.classList.remove('open');
        }
    });
});
