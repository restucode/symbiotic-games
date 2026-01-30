// --- DATABASE GAME (UPDATED WITH URLS) ---
const games = [
    {
        title: "SYMBIOTIC AGENT SHOOTER",
        img: "img/agent.png",
        desc: `Are you ready to face the hardest browser game ever? Symbiotic Agent Shooter challenges elite Agents to protect the ecosystem through 15 levels of relentless neon chaos, culminating in a nearly impossible battle against the Symbiotic Core. With rare power-ups and punishing difficulty that most fail to conquer by Level 5, this is your chance to prove your god-like reflexes. Play now before we nerf the difficulty and share your high score if you survive.`,
        points: ["Space Shooter", "Retro Pixel Art", "High Score System"],
        url: "https://symbiotic-agent-shooter.netlify.app/" 
    },
    {
        title: "BLOCK STACKER",
        img: "img/blox.png",
        desc:  `Test your reflexes and precision in Symbiotic Blox Stacker, a fast-paced tower building game wrapped in a sleek neon aesthetic. Your mission is simple: drop the blocks, stack them high, and don't let the tower fall. But it’s not just about timing you’ll face dynamic challenges that keep you on your toes.`,
        points: ["Physics Based", "Timing Challenge", "Minimalist UI"],
        url: "https://symbiotic-blox.netlify.app/" 
    },
    {
        title: "SYMBIOTIC FLAPPY AGENT",
        img: "img/flappy.png",
        desc: `Step into the neon-soaked world of the Symbiotic. Flappy Agent Symbiotic isn’t just an arcade game it’s a test of precision and endurance. We’ve rebuilt the classic "flappy" mechanics from the ground up with smoother physics and a stunning high contrast aesthetic designed for pure focus.`,
        points: ["Endless Runner", "Character Selection", "Symbiotic Theme"],
        url: "https://symbiotic-flappy-agent.netlify.app/"
    },
    {
        title: "SYMBIOTIC MEMORY MATCH",
        img: "img/memorymatch.png",
        desc: `Sharpen your cognitive reflexes with Symbiotic Memory Match. This isn't just a card game, it's a data synchronization challenge. Enter the grid, uncover hidden nodes, and establish the connections before the system times out.`,
        points: ["Brain Training", "Time Attack", "Card Puzzle"],
        url: "https://memorymatch-symbiotic.netlify.app/"
    },
    {
        title: "SYMBIOTIC-PACMAN AGENT",
        img: "img/pacman.png",
        desc: `Navigate the digital labyrinth in Symbiotic Pacman Agent, where retro arcade nostalgia meets the cutting edge Symbiotic aesthetic. Your directive is clear: traverse the maze, consume all data nodes, and outmaneuver the rogue algorithms hunting you down.`,
        points: ["Maze Runner", "Arcade Classic", "Pilot: Kersa"],
        url: "https://symbiotic-pacman-agent.netlify.app/"
    },
    {
        title: "SYMBIOTIC QUIZ",
        img: "img/quiz.png",
        desc: `Prove your worth as a top tier Agent in Symbiotic Quiz. This isn’t just a trivia game, it’s a validation mechanism for your mind. Decrypt the questions, secure the correct answers, and establish your rank within the network before the timer runs out.`,
        points: ["Educational", "Trivia", "Interactive UI"],
        url: "https://quizit-symbiotic.netlify.app/"
    },
    {
        title: "SYMBIOTIC SNAKE",
        img: "img/snake.png",
        desc: `Revive the golden age of arcade gaming with Symbiotic Snake, reimagined for the modern grid. This isn't just about eating apples, it's about scaling the protocol. Guide the digital serpent through the void, consume data blocks, and extend your chain without crashing the system.`,
        points: ["Custom Skins", "Classic Gameplay", "Responsive Control"],
        url: "https://snake-symbiotic.netlify.app/"
    }
];

let currentGameIndex = 0;

// --- 1. SEARCH & FILTER ---
const searchInput = document.getElementById('search-input');
const cards = document.querySelectorAll('.card');
const noResults = document.getElementById('no-results');

function performSearch(term) {
    term = term.toLowerCase();
    let hasResult = false;

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const category = card.querySelector('.category').innerText.toLowerCase();
        const techStack = card.querySelector('.tech-stack') ? card.querySelector('.tech-stack').innerText.toLowerCase() : "";

        if (title.includes(term) || category.includes(term) || techStack.includes(term)) {
            card.style.display = "block";
            if(card.style.display === "block") card.style.animation = "fadeIn 0.5s ease";
            hasResult = true;
        } else {
            card.style.display = "none";
        }
    });

    noResults.classList.toggle('hidden', hasResult);
    if(!hasResult) noResults.style.display = 'block';
}

searchInput.addEventListener('input', (e) => {
    performSearch(e.target.value);
});

function filterTag(event, tagName) {
    event.stopPropagation(); 
    searchInput.value = tagName;
    performSearch(tagName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 2. HOME / RESET ---
function resetToHome() {
    const detail = document.getElementById('detail-view');
    if (!detail.classList.contains('hidden')) {
        goBack();
    }
    searchInput.value = "";
    cards.forEach(card => {
        card.style.display = "block";
        card.style.animation = "fadeIn 0.5s ease";
    });
    noResults.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 3. OPEN GAME ---
function openGame(index) {
    currentGameIndex = index;
    const warp = document.getElementById('dimension-warp');
    const gallery = document.getElementById('gallery-view');
    const detail = document.getElementById('detail-view');
    const previewImg = document.getElementById('game-img-display');

    warp.classList.add('active');

    setTimeout(() => {
        const game = games[index];
        document.getElementById('game-title').innerText = game.title;
        document.getElementById('game-desc').innerText = game.desc;
        
        // Set background image
        previewImg.style.backgroundImage = `url('${game.img}')`;
        
        previewImg.onclick = function() {
            openLightbox(game.img);
        };
        
        gallery.classList.add('hidden');
        detail.classList.remove('hidden');
        window.scrollTo(0,0);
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

// --- 4. LIGHTBOX FUNCTIONS (FULLSCREEN) ---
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

// --- 5. 3D TILT EFFECT ---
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

// --- 6. SWIPE GESTURE ---
let touchStartX = 0;
let touchEndX = 0;
const detailView = document.getElementById('detail-view');

detailView.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, false);
detailView.addEventListener('touchend', e => { 
    touchEndX = e.changedTouches[0].screenX; 
    if (touchStartX - touchEndX > 50) goBack();
}, false);

// --- 7. LAUNCH GAME (UPDATED LOGIC) ---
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
        alert("Link untuk game ini belum tersedia atau sedang dalam pengembangan.");
    }
}