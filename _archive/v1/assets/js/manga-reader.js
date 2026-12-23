/**
 * Manga Reader System
 * Dynamic RTL / LTR / Webtoon reader overlay generator.
 */

document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    // Fix image paths inside gallery if they start with '../assets'
    const galleryImages = Array.from(gallery.getElementsByTagName('img'));
    galleryImages.forEach(img => {
        const src = img.getAttribute('src');
        if (src && src.startsWith('../assets')) {
            img.setAttribute('src', src.substring(3));
        }
    });

    // Detect current chapter from URL filename (e.g. gallery7.html -> Chapter 7)
    let currentChapter = 1;
    const path = window.location.pathname;
    const match = path.match(/gallery(\d+)\.html/);
    if (match) {
        currentChapter = parseInt(match[1]);
    }

    // Set up state
    let imagesData = galleryImages.map(img => ({
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt') || 'page'
    }));

    let currentImageIndex = 0;
    let readingMode = localStorage.getItem('manga-reader-mode') || 'manga';

    // Generate overlay elements dynamically
    const overlay = document.createElement('div');
    overlay.className = `manga-reader-overlay mode-${readingMode}`;
    overlay.id = 'manga-reader-overlay';

    overlay.innerHTML = `
        <div class="manga-reader-header">
            <div class="manga-reader-title">Fantaryou — Chapitre ${currentChapter}</div>
            <div class="manga-reader-controls">
                <select id="manga-chapter-select" class="manga-reader-select">
                    ${Array.from({ length: 8 }, (_, i) => i + 1).map(num => `
                        <option value="${num}" ${num === currentChapter ? 'selected' : ''}>Chapitre ${num}</option>
                    `).join('')}
                </select>
                <select id="manga-mode-select" class="manga-reader-select">
                    <option value="manga" ${readingMode === 'manga' ? 'selected' : ''}>Sens : Manga (D à G)</option>
                    <option value="comic" ${readingMode === 'comic' ? 'selected' : ''}>Sens : BD (G à D)</option>
                    <option value="webtoon" ${readingMode === 'webtoon' ? 'selected' : ''}>Sens : Webtoon</option>
                </select>
                <select id="manga-page-select" class="manga-reader-select"></select>
                <button class="manga-reader-btn manga-close-btn" id="manga-close-btn">✕</button>
            </div>
        </div>

        <div class="manga-reader-body" id="manga-reader-body">
            <div class="manga-nav-zone manga-nav-zone-left" id="manga-zone-left">
                <div class="manga-nav-hint" id="manga-hint-left">Précédent</div>
            </div>
            <div class="manga-nav-zone manga-nav-zone-right" id="manga-zone-right">
                <div class="manga-nav-hint" id="manga-hint-right">Suivant</div>
            </div>
            <img class="manga-reader-img" id="manga-reader-img" src="" alt="Manga page">
        </div>

        <div class="manga-reader-footer">
            <div class="manga-reader-progress-wrapper">
                <div class="manga-reader-progress-bar" id="manga-progress-bar">
                    <div class="manga-reader-progress-fill" id="manga-progress-fill"></div>
                </div>
            </div>
            <div class="manga-thumbnails-strip" id="manga-thumbnails-strip"></div>
        </div>
        <div class="manga-reader-toast" id="manga-reader-toast">Toast notification</div>
    `;

    document.body.appendChild(overlay);

    // Get references to stable overlay DOM elements (ceux qui ne sont jamais recréés)
    const readerBody = document.getElementById('manga-reader-body');
    const closeBtn = document.getElementById('manga-close-btn');
    const pageSelect = document.getElementById('manga-page-select');
    const chapterSelect = document.getElementById('manga-chapter-select');
    const modeSelect = document.getElementById('manga-mode-select');
    const progressFill = document.getElementById('manga-progress-fill');
    const progressBar = document.getElementById('manga-progress-bar');
    const thumbnailsStrip = document.getElementById('manga-thumbnails-strip');
    const toast = document.getElementById('manga-reader-toast');

    // ✅ Helpers pour récupérer les éléments recréés dynamiquement
    function getOverlayImg() { return document.getElementById('manga-reader-img'); }
    function getHintLeft() { return document.getElementById('manga-hint-left'); }
    function getHintRight() { return document.getElementById('manga-hint-right'); }

    // Build page selector options
    function buildPageSelector() {
        pageSelect.innerHTML = imagesData.map((img, i) => `
            <option value="${i}">Page ${i + 1} / ${imagesData.length}</option>
        `).join('');
    }

    // Build thumbnail strip
    function buildThumbnails() {
        thumbnailsStrip.innerHTML = imagesData.map((img, i) => `
            <img src="${img.src}" class="manga-thumb-item" data-index="${i}" alt="mini-${i + 1}">
        `).join('');
    }

    buildPageSelector();
    buildThumbnails();

    // Toggle reading direction visual hints
    function updateNavHints() {
        const hintLeft = getHintLeft();
        const hintRight = getHintRight();
        if (!hintLeft || !hintRight) return;
        if (readingMode === 'manga') {
            hintLeft.innerText = "Suivant";
            hintRight.innerText = "Précédent";
        } else {
            hintLeft.innerText = "Précédent";
            hintRight.innerText = "Suivant";
        }
    }

    // Show custom toast message
    function showToast(message) {
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // Update progress bar and thumbnails (shared logic)
    function updateProgressAndThumbs() {
        const progressPercent = ((currentImageIndex + 1) / imagesData.length) * 100;
        progressFill.style.width = `${progressPercent}%`;
        pageSelect.value = currentImageIndex;

        const thumbs = thumbnailsStrip.querySelectorAll('.manga-thumb-item');
        thumbs.forEach((thumb, idx) => {
            if (idx === currentImageIndex) {
                thumb.classList.add('active');
                thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            } else {
                thumb.classList.remove('active');
            }
        });
    }

    // Set page function
    function showPage(index) {
        if (index < 0) {
            if (currentChapter > 1) {
                showToast("← Chargement du chapitre précédent...");
                setTimeout(() => { window.location.href = `gallery${currentChapter - 1}.html`; }, 1000);
            } else {
                showToast("Vous êtes au tout premier chapitre.");
            }
            return;
        }

        if (index >= imagesData.length) {
            if (currentChapter < 8) {
                showToast("Chargement du chapitre suivant... →");
                setTimeout(() => { window.location.href = `gallery${currentChapter + 1}.html`; }, 1000);
            } else {
                showToast("Vous avez atteint la fin du dernier chapitre.");
            }
            return;
        }

        currentImageIndex = index;

        if (readingMode === 'webtoon') {
            const images = readerBody.querySelectorAll('.manga-reader-img');
            if (images[currentImageIndex]) {
                images[currentImageIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else {
            // ✅ On récupère toujours l'img fraîchement depuis le DOM
            const currentImg = getOverlayImg();
            if (currentImg) {
                currentImg.style.opacity = 0;
                setTimeout(() => {
                    currentImg.src = imagesData[currentImageIndex].src;
                    currentImg.alt = imagesData[currentImageIndex].alt;
                    currentImg.style.opacity = 1;
                }, 100);
            }
        }

        updateProgressAndThumbs();
    }

    function nextPage() { showPage(currentImageIndex + 1); }
    function prevPage() { showPage(currentImageIndex - 1); }

    // Bind nav zone click handlers après chaque reconstruction du readerBody
    function bindNavZones() {
        const zoneLeft = document.getElementById('manga-zone-left');
        const zoneRight = document.getElementById('manga-zone-right');

        if (zoneLeft) {
            zoneLeft.addEventListener('click', (e) => {
                e.stopPropagation();
                readingMode === 'manga' ? nextPage() : prevPage();
            });
        }

        if (zoneRight) {
            zoneRight.addEventListener('click', (e) => {
                e.stopPropagation();
                readingMode === 'manga' ? prevPage() : nextPage();
            });
        }

        // ✅ Click sur l'image elle-même
        const img = getOverlayImg();
        if (img) {
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                const rect = img.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                if (clickX < rect.width / 2) {
                    readingMode === 'manga' ? nextPage() : prevPage();
                } else {
                    readingMode === 'manga' ? prevPage() : nextPage();
                }
            });
        }
    }

    // Trigger overlay open
    function openReader(startIndex) {
        readingMode = localStorage.getItem('manga-reader-mode') || 'manga';
        overlay.className = `manga-reader-overlay mode-${readingMode} active`;
        document.body.style.overflow = 'hidden';

        if (readingMode === 'webtoon') {
            readerBody.innerHTML = imagesData.map(img => `
                <img class="manga-reader-img" src="${img.src}" alt="${img.alt}">
            `).join('');
            overlay.style.overflowY = 'auto';
            setTimeout(() => showPage(startIndex), 150);
        } else {
            readerBody.innerHTML = `
                <div class="manga-nav-zone manga-nav-zone-left" id="manga-zone-left">
                    <div class="manga-nav-hint" id="manga-hint-left">${readingMode === 'manga' ? 'Suivant' : 'Précédent'}</div>
                </div>
                <div class="manga-nav-zone manga-nav-zone-right" id="manga-zone-right">
                    <div class="manga-nav-hint" id="manga-hint-right">${readingMode === 'manga' ? 'Précédent' : 'Suivant'}</div>
                </div>
                <img class="manga-reader-img" id="manga-reader-img" src="" alt="Manga page">
            `;
            overlay.style.overflowY = 'hidden';
            // ✅ On rebind APRÈS avoir reconstruit le DOM
            bindNavZones();
            showPage(startIndex);
        }

        updateNavHints();
    }

    // Close reader overlay
    function closeReader() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Event Listeners: Grid Images Clicks
    gallery.addEventListener('click', (e) => {
        const target = e.target.closest('img');
        if (target) {
            const index = galleryImages.indexOf(target);
            if (index !== -1) openReader(index);
        }
    });

    // Close buttons
    closeBtn.addEventListener('click', closeReader);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target === readerBody) closeReader();
    });

    // Page Selector Change
    pageSelect.addEventListener('change', (e) => {
        showPage(parseInt(e.target.value));
    });

    // Chapter Selector Change
    chapterSelect.addEventListener('change', (e) => {
        window.location.href = `gallery${e.target.value}.html`;
    });

    // Reading Mode Change
    modeSelect.addEventListener('change', (e) => {
        readingMode = e.target.value;
        localStorage.setItem('manga-reader-mode', readingMode);
        openReader(currentImageIndex);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('active')) return;

        if (e.key === 'Escape') closeReader();

        if (readingMode !== 'webtoon') {
            if (e.key === 'ArrowLeft') {
                readingMode === 'manga' ? nextPage() : prevPage();
            } else if (e.key === 'ArrowRight') {
                readingMode === 'manga' ? prevPage() : nextPage();
            }
        } else {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                nextPage();
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                prevPage();
            }
        }
    });

    // Progress Bar click navigation
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;
        const targetIndex = Math.min(Math.max(Math.floor(ratio * imagesData.length), 0), imagesData.length - 1);
        showPage(targetIndex);
    });

    // Thumbnail strip clicks
    thumbnailsStrip.addEventListener('click', (e) => {
        const thumb = e.target.closest('.manga-thumb-item');
        if (thumb) showPage(parseInt(thumb.getAttribute('data-index')));
    });

    // Touch Swipe navigation
    let touchStartX = 0;
    let touchEndX = 0;

    readerBody.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    readerBody.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        if (readingMode === 'webtoon') return;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                readingMode === 'manga' ? nextPage() : prevPage();
            } else {
                readingMode === 'manga' ? prevPage() : nextPage();
            }
        }
    }

    // Webtoon scroll tracking
    overlay.addEventListener('scroll', () => {
        if (readingMode !== 'webtoon') return;

        const images = readerBody.querySelectorAll('.manga-reader-img');
        const containerHeight = overlay.clientHeight;
        let visibleIndex = 0;
        let maxVisibleArea = 0;

        images.forEach((img, idx) => {
            const rect = img.getBoundingClientRect();
            const top = Math.max(0, rect.top);
            const bottom = Math.min(containerHeight, rect.bottom);
            const visibleHeight = Math.max(0, bottom - top);
            if (visibleHeight > maxVisibleArea) {
                maxVisibleArea = visibleHeight;
                visibleIndex = idx;
            }
        });

        if (visibleIndex !== currentImageIndex) {
            currentImageIndex = visibleIndex;
            updateProgressAndThumbs();
        }
    });
});