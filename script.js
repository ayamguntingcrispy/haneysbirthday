// ========== WAIT FOR DOM TO LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
    
    // ---------- IMAGE DATA (UPDATE THESE WITH YOUR ACTUAL IMAGE FILENAMES) ----------
    // Place your images inside the "images/" folder
    const imageList = [
        { src: 'images/birthday 2.jpeg', caption: 'aku sayang kau weh frfr' },
        { src: 'images/birthday 3.jpeg', caption: 'struggle tau aku coding ni, pelis appriciate' },
        { src: 'images/birthday 4.jpeg', caption: 'goodluck gak for your interview, aku doakan kau berjaya okay!!!' },
        { src: 'images/birthday 5.jpeg', caption: 'jangan cakap diri sendiri buruk eh, ko taktahu ke ko ibarat bunga bunga di taman' },
        { src: 'images/birthday 6.jpeg', caption: 'sorry weh ni je aku mampu buatkan huhu' },
        { src: 'images/birthday 7.jpeg', caption: 'awh tengok comey dowh kita' },
        { src: 'images/birthday 8.jpeg', caption: 'thankyou sebab jadi kawan aku weh' },
        { src: 'images/birthday 9.jpeg', caption: 'i hope yk how much u meant in my life' },
        { src: 'images/birthday 10.jpeg', caption: 'aku harap friendship kita kekal sampai bebila ' },
        { src: 'images/birthday 11.jpeg', caption: 'kau ibarat o2 dan aku merupakan pokok, tanpa ko aku mampuih' },
        { src: 'images/birthday 12.jpeg', caption: 'aku harap sangat life treats you well' },
        { src: 'images/birthday 13.jpeg', caption: 'AKU SAYANG KAUUUUU GILA GILA' },
        { src: 'images/birthday 14.jpeg', caption: 'MWAH' },
    ];
    
    // Size classes for random images
    const sizeClasses = ['img-size-small', 'img-size-medium', 'img-size-large'];
    
    // DOM Elements
    const frontPage = document.getElementById('frontPage');
    const secondPage = document.getElementById('secondPage');
    const enterBtn = document.getElementById('enterBtn');
    const randomImagesContainer = document.getElementById('randomImagesContainer');
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    // Popup elements
    const popupModal = document.getElementById('imagePopup');
    const popupImage = document.getElementById('popupImage');
    const popupCaption = document.getElementById('popupCaption');
    const closePopupBtn = document.getElementById('closePopupBtn');
    const closePopupSpan = document.querySelector('.close-popup');
    
    // Confetti canvas
    const canvas = document.getElementById('confettiCanvas');
    let ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    
    // ========== RESIZE CANVAS ==========
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // ========== CONFETTI BURST FUNCTION ==========
    function createConfettiBurst() {
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 7 + 2,
                speedY: Math.random() * 7 + 3,
                speedX: (Math.random() - 0.5) * 3.5,
                color: `hsl(${Math.random() * 360}, 80%, 65%)`,
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 8
            });
        }
        if (!animationId) startConfettiAnimation();
        setTimeout(() => {
            if (particles.length === 0 && animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }, 2800);
    }
    
    function startConfettiAnimation() {
        if (animationId) cancelAnimationFrame(animationId);
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let anyAlive = false;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.speedX;
                p.y += p.speedY;
                p.rotation += p.rotSpeed;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
                ctx.restore();
                if (p.y < canvas.height + 80) anyAlive = true;
            }
            particles = particles.filter(p => p.y < canvas.height + 100);
            if (anyAlive && particles.length > 0) {
                animationId = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                particles = [];
            }
        }
        animationId = requestAnimationFrame(animate);
    }
    
    // ========== POPUP FUNCTIONS ==========
    function showImagePopup(imgSrc, captionText) {
        popupImage.src = imgSrc;
        popupImage.alt = 'Birthday surprise';
        popupCaption.textContent = captionText;
        popupModal.style.display = 'flex';
        createConfettiBurst();
    }
    
    function closePopup() {
        popupModal.style.display = 'none';
    }
    
    // ========== RANDOM POSITION GENERATOR ==========
    function getRandomPosition(container, elementWidth, elementHeight) {
        const containerRect = container.getBoundingClientRect();
        const maxX = Math.max(containerRect.width - elementWidth - 20, 100);
        const maxY = Math.max(containerRect.height - elementHeight - 20, 300);
        
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;
        
        return { x: randomX, y: randomY };
    }
    
    // ========== LOAD IMAGES IN RANDOM POSITIONS ==========
    function loadRandomImages() {
        randomImagesContainer.innerHTML = '';
        
        // Set container height based on window
        randomImagesContainer.style.minHeight = '550px';
        randomImagesContainer.style.position = 'relative';
        
        imageList.forEach((img, index) => {
            const randomDiv = document.createElement('div');
            randomDiv.className = 'random-img';
            
            // Random size class
            const randomSize = sizeClasses[Math.floor(Math.random() * sizeClasses.length)];
            randomDiv.classList.add(randomSize);
            
            const imgElement = document.createElement('img');
            imgElement.src = img.src;
            imgElement.alt = `Birthday memory ${index + 1}`;
            
            // Fallback if image missing
            imgElement.onerror = function() {
                this.src = 'https://via.placeholder.com/150x150?text=Birthday+Joy';
            };
            
            randomDiv.appendChild(imgElement);
            
            // Add click popup
            randomDiv.addEventListener('click', () => {
                showImagePopup(img.src, img.caption);
            });
            
            randomImagesContainer.appendChild(randomDiv);
            
            // Position after render
            setTimeout(() => {
                const width = randomDiv.offsetWidth;
                const height = randomDiv.offsetHeight;
                const pos = getRandomPosition(randomImagesContainer, width, height);
                randomDiv.style.left = `${pos.x}px`;
                randomDiv.style.top = `${pos.y}px`;
                randomDiv.style.position = 'absolute';
            }, 10);
        });
    }
    
    // Reposition on window resize to maintain random feel
    function repositionAllImages() {
        const images = document.querySelectorAll('.random-img');
        images.forEach((img) => {
            const width = img.offsetWidth;
            const height = img.offsetHeight;
            const pos = getRandomPosition(randomImagesContainer, width, height);
            img.style.left = `${pos.x}px`;
            img.style.top = `${pos.y}px`;
        });
    }
    
    // ========== PAGE TRANSITION ==========
    enterBtn.addEventListener('click', () => {
        frontPage.style.display = 'none';
        secondPage.style.display = 'flex';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        createConfettiBurst();
        
        // Load random images when entering second page
        loadRandomImages();
        
        // Welcome message
        const welcomeMsg = document.createElement('div');
        welcomeMsg.textContent = 'mbaaaaa power dak wei aku buat ni utk ko, aku harap ko suka love you';
        welcomeMsg.style.position = 'fixed';
        welcomeMsg.style.bottom = '30px';
        welcomeMsg.style.left = '50%';
        welcomeMsg.style.transform = 'translateX(-50%)';
        welcomeMsg.style.background = '#ffebd2';
        welcomeMsg.style.padding = '12px 24px';
        welcomeMsg.style.borderRadius = '50px';
        welcomeMsg.style.fontWeight = 'bold';
        welcomeMsg.style.zIndex = '1001';
        welcomeMsg.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        welcomeMsg.style.border = '2px solid #ffa559';
        document.body.appendChild(welcomeMsg);
        setTimeout(() => welcomeMsg.remove(), 3500);
    });
    
    // Reposition on window resize
    window.addEventListener('resize', () => {
        if (secondPage.style.display === 'flex') {
            repositionAllImages();
        }
        resizeCanvas();
    });
    
    // ========== BACK TO TOP BUTTON ==========
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        createConfettiBurst();
    });
    
    // ========== CLOSE POPUP EVENTS ==========
    closePopupBtn.addEventListener('click', closePopup);
    if (closePopupSpan) closePopupSpan.addEventListener('click', closePopup);
    popupModal.addEventListener('click', (e) => {
        if (e.target === popupModal) closePopup();
    });
    
    // Small confetti on front page for fun
    setTimeout(() => {
        if (frontPage.style.display !== 'none') {
            createConfettiBurst();
        }
    }, 800);
    
    console.log('🎂 Birthday website ready! Edit the paragraph in the wish card (id="wishParagraph") in index.html');
});

// ========== BACKGROUND MUSIC - PASTI BERBUNYI ==========
// Buat audio element
const bgMusic = new Audio();
bgMusic.src = 'musics/clairo.mp3';
bgMusic.loop = true;
bgMusic.volume = 0.4;  // Volume 40%

let musicStarted = false;

// Function to play music
function startMusic() {
    if (!musicStarted) {
        bgMusic.play().then(() => {
            musicStarted = true;
            console.log('✅ Music is playing!');
            // Show small visual feedback
            showMusicPlayingFeedback();
        }).catch((error) => {
            console.log('Play failed:', error);
        });
    }
}

// Feedback visual ringkas bila music start
function showMusicPlayingFeedback() {
    const feedback = document.createElement('div');
    feedback.innerHTML = 'north - clairo is playing';
    feedback.style.position = 'fixed';
    feedback.style.bottom = '80px';
    feedback.style.right = '20px';
    feedback.style.background = 'rgba(0,0,0,0.7)';
    feedback.style.color = '#ffd966';
    feedback.style.padding = '8px 16px';
    feedback.style.borderRadius = '30px';
    feedback.style.fontSize = '0.8rem';
    feedback.style.zIndex = '1002';
    feedback.style.fontWeight = 'bold';
    feedback.style.backdropFilter = 'blur(5px)';
    document.body.appendChild(feedback);
    setTimeout(() => {
        if (feedback && feedback.remove) feedback.remove();
    }, 2500);
}

// ===== CARA PALING RELIABLE: Start music bila user klik mana-mana =====
// Ini akan start music bila user klik FIRST TIME (termasuk klik button "CLICK HERE")
document.body.addEventListener('click', function startOnClick() {
    startMusic();
    // Lepas dah start, remove event listener supaya tak repeat
    document.body.removeEventListener('click', startOnClick);
}, { once: true });  // { once: true } means hanya jalan sekali

// Juga untuk touch screen (mobile)
document.body.addEventListener('touchstart', function startOnTouch() {
    startMusic();
    document.body.removeEventListener('touchstart', startOnTouch);
}, { once: true });

// Khas untuk button "CLICK HERE" - pastikan music start bila button tu ditekan
const checkEnterBtn = setInterval(() => {
    const enterBtn = document.getElementById('enterBtn');
    if (enterBtn && !enterBtn._musicHooked) {
        enterBtn._musicHooked = true;
        enterBtn.addEventListener('click', () => {
            if (!musicStarted) {
                setTimeout(() => startMusic(), 50);
            }
        });
        clearInterval(checkEnterBtn);
    }
}, 200);

// Optional: Tambah indicator kalau music belum start (supaya user tahu kena klik)
function showClickHint() {
    if (musicStarted) return;
    
    const hint = document.createElement('div');
    hint.id = 'musicClickHint';
    hint.innerHTML = 'nanti next page ko akan dengo lagu';
    hint.style.position = 'fixed';
    hint.style.bottom = '30px';
    hint.style.left = '50%';
    hint.style.transform = 'translateX(-50%)';
    hint.style.background = 'rgba(0,0,0,0.8)';
    hint.style.color = '#ffcc88';
    hint.style.padding = '10px 20px';
    hint.style.borderRadius = '50px';
    hint.style.fontSize = '0.85rem';
    hint.style.zIndex = '1002';
    hint.style.fontWeight = 'bold';
    hint.style.whiteSpace = 'nowrap';
    hint.style.backdropFilter = 'blur(8px)';
    hint.style.border = '1px solid #ffaa66';
    hint.style.fontFamily = 'Poppins, sans-serif';
    document.body.appendChild(hint);
    
    // Hilang selepas 5 saat atau bila music start
    setTimeout(() => {
        if (hint && hint.remove) hint.remove();
    }, 5000);
}

setTimeout(() => {
    if (!musicStarted) showClickHint();
}, 1000);

console.log('🎵 Music ready - Klik di mana-mana atau tekan button untuk mulakan muzik!');