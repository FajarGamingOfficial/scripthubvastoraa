let player;
let timerStarted = false;
let timeLeft = 30;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        videoId: 'au1IrKL-_nM', // ID Video kamu
        events: {
            'onStateChange': function(event) {
                if (event.data == YT.PlayerState.PLAYING && !timerStarted) {
                    startTimer();
                    timerStarted = true;
                }
            }
        }
    });
}

function startTimer() {
    const timerText = document.getElementById('timer-text');
    const btn = document.getElementById('unlock-btn');
    
    let countdown = setInterval(() => {
        timeLeft--;
        timerText.innerText = `Tunggu ${timeLeft} detik lagi...`;

        if (timeLeft <= 0) {
            clearInterval(countdown);
            timerText.style.display = 'none';
            btn.style.display = 'inline-block';
            btn.classList.remove('btn-disabled');
            btn.href = "final.html"; // Pergi ke web ketiga
        }
    }, 1000);
}