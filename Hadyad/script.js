document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const startBtn = document.getElementById('start-btn');
    const mainExperience = document.getElementById('main-experience');
    const topBar = document.getElementById('top-bar');
    const bottomNav = document.getElementById('bottom-nav');

    const progressFill = document.getElementById('progress-fill');
    const progressLabel = document.getElementById('progress-label');

    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const musicIcon = document.getElementById('music-icon');
    const musicText = document.getElementById('music-text');
    let isPlaying = false;

    const envelope = document.getElementById('envelope');
    const fullLetter = document.getElementById('full-letter');
    const toggleLetterBtn = document.getElementById('toggle-letter-btn');
    let letterEverOpened = false;

    const loveCards = document.querySelectorAll('.love-card');

    const giftBox = document.getElementById('gift-box');
    const secretMessage = document.getElementById('secret-message');
    const closeGiftBtn = document.getElementById('close-gift-btn');

    const quoteItems = [
        {
            mood: 'Qaddarin',
            text: '"Quruxda dhabta ahi waa marka uu qofku kugu soo kordhiyo degganaan aanad cid kale ka helin."'
        },
        {
            mood: 'Mahadnaq',
            text: '"Mar walba oo aan kula hadlo, waxaan xasuustaa sababta aan nolosha ugu faraxsanahay."'
        },
        {
            mood: 'Naxariis',
            text: '"Waxaad tahay qofka keliya ee si fudud u beddeli kara jawiga maalintayda oo dhan."'
        },
        {
            mood: 'Xiriir Dhab Ah',
            text: '"Inaan ku haysto waa mid ka mid ah waxyaabaha ugu qiimaha badan ee igu dhacay."'
        }
    ];
    let currentQuoteIndex = 0;

    const quoteMood = document.getElementById('quote-mood');
    const quoteText = document.getElementById('quote-text');
    const quoteCounter = document.getElementById('quote-counter');
    const prevQuoteBtn = document.getElementById('prev-quote');
    const nextQuoteBtn = document.getElementById('next-quote');
    const quoteDots = document.querySelectorAll('.quote-dot');

    const finalName = document.getElementById('final-name');
    const replayBtn = document.getElementById('replay-btn');

    let spawnHeartBurst = () => {};

    if (welcomeScreen) {
        welcomeScreen.classList.add('pre-enter');
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                welcomeScreen.classList.remove('pre-enter');
            });
        });
    }

    function syncMusicButtonUI(playing) {
        isPlaying = playing;
        if (musicToggle) {
            musicToggle.setAttribute('aria-pressed', String(playing));
        }
        if (musicIcon) {
            musicIcon.textContent = playing ? '🎵' : '🔇';
        }
        if (musicText) {
            musicText.textContent = playing ? 'Wuu shidan yahay' : 'Codka';
        }
    }

    function hasAudioSource() {
        if (!bgMusic) return false;
        if (bgMusic.getAttribute('src') && bgMusic.getAttribute('src').trim() !== '') {
            return true;
        }
        const sourceEl = bgMusic.querySelector('source');
        return Boolean(sourceEl && sourceEl.getAttribute('src') && sourceEl.getAttribute('src').trim() !== '');
    }

    function startMusic() {
        if (!bgMusic || !hasAudioSource()) {
            syncMusicButtonUI(false);
            return;
        }
        bgMusic.volume = 0.32;
        const playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === 'function') {
            playPromise.then(() => {
                syncMusicButtonUI(true);
            }).catch(() => {
                syncMusicButtonUI(false);
            });
        } else {
            syncMusicButtonUI(true);
        }
    }

    function stopMusic() {
        if (!bgMusic) return;
        try {
            bgMusic.pause();
        } catch (e) {
            // Ignore pause errors when source is empty
        }
        syncMusicButtonUI(false);
    }

    syncMusicButtonUI(false);

    function updateReadingProgress() {
        if (!mainExperience || mainExperience.classList.contains('hidden')) return;
        const scrollTop = window.scrollY || window.pageYOffset || 0;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        const percent = Math.round(ratio * 100);

        if (progressFill) {
            progressFill.style.width = `${percent}%`;
        }
        if (progressLabel) {
            progressLabel.textContent = `${percent}%`;
        }
    }

    function revealVisibleSections() {
        const sections = document.querySelectorAll('.fade-in-section');
        const navItems = document.querySelectorAll('.nav-item');

        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) {
                sec.classList.add('is-visible');
                if (sec.id === 'gebogebo' && finalName) {
                    finalName.classList.add('pop-in');
                }
            }
        });

        let activeSectionId = null;
        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
                activeSectionId = sec.getAttribute('id');
            }
        });

        if (activeSectionId) {
            navItems.forEach(item => {
                item.classList.toggle('active', item.getAttribute('data-section') === activeSectionId);
            });
        }
    }

    window.addEventListener('scroll', () => {
        updateReadingProgress();
        revealVisibleSections();
    }, { passive: true });

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startMusic();

            if (welcomeScreen) {
                welcomeScreen.classList.add('fade-out');
            }
            spawnHeartBurst(10);

            setTimeout(() => {
                if (welcomeScreen) welcomeScreen.style.display = 'none';
                if (mainExperience) mainExperience.classList.remove('hidden');
                if (topBar) topBar.classList.remove('hidden');
                if (bottomNav) bottomNav.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'instant' });
                updateReadingProgress();
                revealVisibleSections();
            }, 780);
        });
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (isPlaying) {
                stopMusic();
            } else {
                startMusic();
            }
        });
    }

    function showLetterPaper() {
        if (!fullLetter) return;
        fullLetter.classList.remove('hidden');
        fullLetter.classList.remove('paragraphs-revealed');
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                fullLetter.classList.add('paragraphs-revealed');
            });
        });
        if (toggleLetterBtn) {
            toggleLetterBtn.textContent = 'Xir warqadda';
        }
        if (!letterEverOpened) {
            letterEverOpened = true;
            spawnHeartBurst(7);
        }
        setTimeout(() => {
            fullLetter.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 250);
    }

    function openEnvelope() {
        if (!envelope) return;
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            setTimeout(showLetterPaper, 650);
        } else if (fullLetter && fullLetter.classList.contains('hidden')) {
            showLetterPaper();
        }
    }

    function closeLetterToEnvelope() {
        if (fullLetter) {
            fullLetter.classList.remove('paragraphs-revealed');
            fullLetter.classList.add('hidden');
        }
        if (envelope) {
            envelope.classList.remove('open');
            envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    if (envelope) {
        envelope.addEventListener('click', openEnvelope);
        envelope.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope();
            }
        });
    }

    if (toggleLetterBtn) {
        toggleLetterBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLetterToEnvelope();
        });
    }

    loveCards.forEach(card => {
        const toggleCard = () => {
            const nextState = !card.classList.contains('flipped');
            card.classList.toggle('flipped', nextState);
            card.setAttribute('aria-pressed', String(nextState));
        };

        card.addEventListener('click', toggleCard);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard();
            }
        });
    });

    function openGiftBox() {
        if (!giftBox || giftBox.classList.contains('opened')) return;
        giftBox.classList.add('opened');
        spawnHeartBurst(14);
        setTimeout(() => {
            giftBox.classList.add('hidden');
            if (secretMessage) {
                secretMessage.classList.remove('hidden');
                secretMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 560);
    }

    function closeGiftBox() {
        if (secretMessage) {
            secretMessage.classList.add('hidden');
        }
        if (giftBox) {
            giftBox.classList.remove('opened', 'hidden');
        }
    }

    if (giftBox) {
        giftBox.addEventListener('click', openGiftBox);
        giftBox.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openGiftBox();
            }
        });
    }

    if (closeGiftBtn) {
        closeGiftBtn.addEventListener('click', closeGiftBox);
    }

    function renderQuote(index) {
        const safeIndex = ((index % quoteItems.length) + quoteItems.length) % quoteItems.length;
        currentQuoteIndex = safeIndex;
        const item = quoteItems[currentQuoteIndex];

        if (quoteText) {
            quoteText.classList.add('is-swapping');
        }
        if (quoteMood) {
            quoteMood.style.opacity = '0';
        }

        setTimeout(() => {
            if (quoteMood) {
                quoteMood.textContent = item.mood;
                quoteMood.style.opacity = '1';
            }
            if (quoteText) {
                quoteText.textContent = item.text;
                quoteText.classList.remove('is-swapping');
            }
            if (quoteCounter) {
                quoteCounter.textContent = `${currentQuoteIndex + 1} / ${quoteItems.length}`;
            }
            quoteDots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentQuoteIndex);
            });
        }, 250);    }
});
