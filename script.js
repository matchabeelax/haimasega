// --- Logika Carousel (Slide Gambar) ---

let currentSlide = 0;
const carouselInner = document.getElementById('carousel-inner');
const slides = document.querySelectorAll('.carousel-item');
const totalSlides = slides.length;
const slideIndicators = document.getElementById('slide-indicators');

function createIndicators() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        slideIndicators.appendChild(dot);
    }
}

function updateCarousel() {
    carouselInner.style.transform = `translateX(${-currentSlide * 100}%)`;
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

// Fungsi global agar bisa diakses dari tombol HTML
window.moveSlide = function(direction) {
    currentSlide += direction;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    updateCarousel();
}

createIndicators();


// --- Logika Audio (Musik: The Night We Met) ---

const postMusic = document.getElementById('post-music');
const musicToggleBtn = document.getElementById('music-toggle-btn');
let isPlaying = false;

musicToggleBtn.addEventListener('click', function() {
    if (isPlaying) {
        postMusic.pause();
        musicToggleBtn.textContent = 'Putar';
    } else {
        // Coba putar musik, tangani jika gagal (misal: browser memblokir auto-play)
        postMusic.play().then(() => {
            // Berhasil diputar
        }).catch(error => {
            console.error("Gagal memutar audio:", error);
            alert("Browser mungkin memblokir pemutaran otomatis. Silakan izinkan pemutaran audio.");
        });
        musicToggleBtn.textContent = 'Jeda';
    }
    isPlaying = !isPlaying;
});


// --- Logika Interaksi (Like & Komentar) ---

const likeButton = document.getElementById('like-button');
const commentButton = document.getElementById('comment-button');
const commentSection = document.getElementById('comment-section');
const loveValueSpan = document.getElementById('love-value');

let likeCount = 0;

// A. Logika Tombol Komentar
commentButton.addEventListener('click', function() {
    commentSection.style.display = commentSection.style.display === 'none' ? 'block' : 'none';
});

// B. Logika Tombol Like dan Persentase Cinta
likeButton.addEventListener('click', function() {
    likeCount++; 

    // Perhitungan Persentase Cinta
    const minLove = 70;
    const maxLove = 100;
    const maxLikesGoal = 10;
    
    let basePercentage = Math.min(100, (likeCount / maxLikesGoal) * 100);

    let finalPercentage;
    
    if (basePercentage < minLove) {
        finalPercentage = Math.floor(basePercentage);
    } else {
        // Gunakan angka random tinggi setelah mencapai batas minimum 70%
        const randomLove = Math.floor(Math.random() * (maxLove - minLove + 1)) + minLove;
        finalPercentage = Math.min(maxLove, randomLove);
    }
    
    // Update tampilan
    loveValueSpan.textContent = `${finalPercentage}%`;
    
    // Opsional: Ubah teks tombol
    likeButton.textContent = `❤️ Disukai (${likeCount})`;
});