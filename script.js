const starsContainer = document.getElementById('stars-container');
const count = 150; // Jumlah bintang

for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    // Ukuran kecil-kecil
    const size = Math.random() * 3 + 'px';
    star.style.width = size;
    star.style.height = size;
    
    // Posisi acak
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    
    // Durasi kedip acak
    star.style.setProperty('--d', Math.random() * 3 + 2 + 's');
    
    starsContainer.appendChild(star);
}