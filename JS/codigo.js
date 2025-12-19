const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('millisecons');

const startBtn = document.getElementById('startbtn');
const pauseBtn = document.getElementById('pausetbtn');
const resumeBtn = document.getElementById('resumetbtn');
const restartBtn = document.getElementById('resetartbtn');

let interval = null;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let isPaused = false;

startBtn.addEventListener('click', startTime);
pauseBtn.addEventListener('click', pauseTime);
resumeBtn.addEventListener('click', resumeTime);
restartBtn.addEventListener('click', resetTime);

function startTime() {
    if (interval) return; 

    interval = setInterval(() => {
        if (!isPaused) {
            milliseconds += 10;

            if (milliseconds === 1000) {
                seconds++;
                milliseconds = 0;
            }

            if (seconds === 60) {
                minutes++;
                seconds = 0;
            }

            updateDisplay();
        }
    }, 10);

    startBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
}

function pauseTime() {
    isPaused = true;
    pauseBtn.style.display = 'none';
    resumeBtn.style.display = 'flex';
}

function resumeTime() {
    isPaused = false;
    resumeBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
}

function resetTime() {
    clearInterval(interval);
    interval = null;
    isPaused = false;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    millisecondsEl.textContent = '000';

    startBtn.style.display = 'flex';
    pauseBtn.style.display = 'none';
    resumeBtn.style.display = 'none';
}

function updateDisplay() {
    minutesEl.textContent = formatTime(minutes);
    secondsEl.textContent = formatTime(seconds);
    millisecondsEl.textContent = formatMilliseconds(milliseconds);
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

function formatMilliseconds(time) {
    return time.toString().padStart(3, '0');
}
