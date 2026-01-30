// --- DATABASE GAME ---
const games = [
    {
        title: "SYMBIOTIC AGENT SHOOTER",
        img: "img/agent.png",
        desc: `Are you ready to face the hardest browser game ever? Symbiotic Agent Shooter challenges elite Agents to protect the ecosystem through 15 levels of relentless neon chaos, culminating in a nearly impossible battle against the Symbiotic Core. With rare power-ups and punishing difficulty that most fail to conquer by Level 5, this is your chance to prove your god-like reflexes. Play now before we nerf the difficulty and share your high score if you survive.`,
        points: ["Space Shooter", "Retro Pixel Art"],
        url: "https://symbiotic-agent-shooter.netlify.app/" 
    },
    {
        title: "BLOCK STACKER",
        img: "img/blox.png",
        desc:  `Test your reflexes and precision in Symbiotic Blox Stacker, a fast-paced tower building game wrapped in a sleek neon aesthetic. Your mission is simple: drop the blocks, stack them high, and don't let the tower fall. But it’s not just about timing you’ll face dynamic challenges that keep you on your toes.`,
        points: ["Physics Based", "Timing Challenge"],
        url: "https://symbiotic-blox.netlify.app/" 
    },
    {
        title: "SYMBIOTIC FLAPPY AGENT",
        img: "img/flappy.png",
        desc: `Step into the neon-soaked world of the Symbiotic. Flappy Agent Symbiotic isn’t just an arcade game it’s a test of precision and endurance. We’ve rebuilt the classic "flappy" mechanics from the ground up with smoother physics and a stunning high contrast aesthetic designed for pure focus.`,
        points: ["Endless Runner", "Symbiotic Theme"],
        url: "https://symbiotic-flappy-agent.netlify.app/"
    },
    {
        title: "SYMBIOTIC MEMORY MATCH",
        img: "img/memorymatch.png",
        desc: `Sharpen your cognitive reflexes with Symbiotic Memory Match. This isn't just a card game, it's a data synchronization challenge. Enter the grid, uncover hidden nodes, and establish the connections before the system times out.`,
        points: ["Brain Training", "Card Puzzle"],
        url: "https://memorymatch-symbiotic.netlify.app/"
    },
    {
        title: "SYMBIOTIC PACMAN AGENT",
        img: "img/pacman.png",
        desc: `Navigate the digital labyrinth in Symbiotic Pacman Agent, where retro arcade nostalgia meets the cutting edge Symbiotic aesthetic. Your directive is clear: traverse the maze, consume all data nodes, and outmaneuver the rogue algorithms hunting you down.`,
        points: ["Maze Runner", "Arcade Classic"],
        url: "https://symbiotic-pacman-agent.netlify.app/"
    },
    {
        title: "SYMBIOTIC QUIZ",
        img: "img/quiz.png",
        desc: `Prove your worth as a top tier Agent in Symbiotic Quiz. This isn’t just a trivia game, it’s a validation mechanism for your mind. Decrypt the questions, secure the correct answers, and establish your rank within the network before the timer runs out.`,
        points: ["Educational", "Trivia"],
        url: "https://quizit-symbiotic.netlify.app/"
    },
    {
        title: "SYMBIOTIC SNAKE",
        img: "img/snake.png",
        desc: `Revive the golden age of arcade gaming with Symbiotic Snake, reimagined for the modern grid. This isn't just about eating apples, it's about scaling the protocol. Guide the digital serpent through the void, consume data blocks, and extend your chain without crashing the system.`,
        points: ["Custom Skins", "Classic Gameplay"],
        url: "https://snake-symbiotic.netlify.app/"
    }
];

let currentGameIndex = 0;

// --- 1. SEARCH & FILTER ---
const desktopSearch = document.getElementById('desktop-search-input');
const mobileSearch = document.getElementById('mobile-search-input');
const cards = document.querySelectorAll('.card');
const noResults = document.getElementById('no-results');

function performSearch(term) {
    term = term.toLowerCase();
    let hasResult = false;

    // Sync input values (agar tampilan konsisten)
    if(desktopSearch) desktopSearch.value = term;
    if(mobileSearch) mobileSearch.value = term;

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const category = card.querySelector('.category').innerText.toLowerCase();
        const techStack = card.querySelector('.tech-stack') ? card.querySelector('.tech-stack').innerText.toLowerCase() : "";

        if (title.includes(term) || category.includes(term) || techStack.includes(term)) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.5s ease";
            hasResult = true;
        } else {
            card.style.display = "none";
        }
    });

    if(noResults) {
        noResults.classList.toggle('hidden', hasResult);
        if(!hasResult) noResults.style.display = 'block';
    }
}

// Attach listener ke Desktop Input
if(desktopSearch) {
    desktopSearch.addEventListener('input', (e) => performSearch(e.target.value));
}

// Attach listener ke Mobile Input
if(mobileSearch) {
    mobileSearch.addEventListener('input', (e) => performSearch(e.target.value));
}

function filterTag(event, tagName) {
    event.stopPropagation(); 
    // Close mobile popup if active
    document.getElementById('search-overlay').classList.add('hidden');
    performSearch(tagName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 2. MOBILE POPUP SEARCH ---
function toggleSearchPopup() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('mobile-search-input');
    
    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        setTimeout(() => input.focus(), 100); // Auto focus saat dibuka
    } else {
        overlay.classList.add('hidden');
    }
}

// --- 3. HOME / RESET ---
function resetToHome() {
    const detail = document.getElementById('detail-view');
    if (!detail.classList.contains('hidden')) {
        goBack();
    }
    
    // Reset search
    if(desktopSearch) desktopSearch.value = "";
    if(mobileSearch) mobileSearch.value = "";
    
    // Hide mobile popup if open
    document.getElementById('search-overlay').classList.add('hidden');

    cards.forEach(card => {
        card.style.display = "block";
        card.style.animation = "fadeIn 0.5s ease";
    });
    if(noResults) noResults.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 4. OPEN GAME ---
function openGame(index) {
    currentGameIndex = index;
    const warp = document.getElementById('dimension-warp');
    const gallery = document.getElementById('gallery-view');
    const detail = document.getElementById('detail-view');
    const previewImg = document.getElementById('game-img-display');

    // Reset gambar dulu
    previewImg.style.backgroundImage = 'none';

    warp.classList.add('active');

    setTimeout(() => {
        const game = games[index];
        document.getElementById('game-title').innerText = game.title;
        document.getElementById('game-desc').innerText = game.desc;
        
        previewImg.style.backgroundImage = `url('${game.img}')`;
        previewImg.onclick = function() { openLightbox(game.img); };
        
        gallery.classList.add('hidden');
        detail.classList.remove('hidden');
        
        window.scrollTo(0,0);
        detail.scrollTop = 0; 
        warp.classList.remove('active');
    }, 800);
}

function goBack() {
    const detail = document.getElementById('detail-view');
    const gallery = document.getElementById('gallery-view');
    detail.style.opacity = '0';
    setTimeout(() => {
        detail.classList.add('hidden');
        detail.style.opacity = '1';
        gallery.classList.remove('hidden');
    }, 300);
}

// --- 5. LIGHTBOX ---
function openLightbox(imgSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc; 
    lightbox.classList.remove('hidden'); 
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('hidden'); 
}

// --- 6. 3D TILT EFFECT ---
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10; 
        const rotateY = ((x - centerX) / centerX) * 10;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
    });
});

// --- 7. SWIPE GESTURE ---
let touchStartX = 0;
let touchEndX = 0;
const detailView = document.getElementById('detail-view');

if(detailView) {
    detailView.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, false);
    detailView.addEventListener('touchend', e => { 
        touchEndX = e.changedTouches[0].screenX; 
        if (touchStartX - touchEndX > 50) goBack();
    }, false);
}

// --- 8. LAUNCH GAME ---
function launchGame() {
    const game = games[currentGameIndex];
    if (game.url && game.url !== "#" && game.url !== "") {
        const btn = document.querySelector('.btn-primary');
        const originalText = btn.innerText;
        btn.innerText = "INITIALIZING...";
        setTimeout(() => {
            window.location.href = game.url; 
            setTimeout(() => { btn.innerText = originalText; }, 1000);
        }, 500); 
    } else {
        alert("Link not available yet.");
    }
}