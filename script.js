const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const progressFill = document.getElementById('progress-fill');
const heartBtn = document.getElementById('heart-btn');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const openLetter = document.getElementById('open-letter');
const closeLetter = document.getElementById('close-letter');
const panel = document.getElementById('letter-panel');

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().catch(e => console.log("Interação necessária"));
        playIcon.classList.replace('fa-play', 'fa-pause');
    } else {
        audio.pause();
        playIcon.classList.replace('fa-pause', 'fa-play');
    }
});

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${percent}%`;
        
        let curMins = Math.floor(audio.currentTime / 60);
        let curSecs = Math.floor(audio.currentTime % 60);
        currentTimeEl.innerText = `${curMins}:${curSecs < 10 ? '0'+curSecs : curSecs}`;
    }
});

audio.addEventListener('loadedmetadata', () => {
    let durMins = Math.floor(audio.duration / 60);
    let durSecs = Math.floor(audio.duration % 60);
    durationTimeEl.innerText = `${durMins}:${durSecs < 10 ? '0'+durSecs : durSecs}`;
});

heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('active');
    heartBtn.querySelector('i').classList.toggle('fas');
    heartBtn.querySelector('i').classList.toggle('far');
});

openLetter.addEventListener('click', () => {
    panel.classList.add('active');
});

closeLetter.addEventListener('click', () => {
    panel.classList.remove('active');
});