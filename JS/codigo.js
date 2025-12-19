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

    
startBtn.addEventListener('click',  startTime)

function startTime() {

    interval = setInterval(() => {
        
        if(!isPaused){

            milliseconds += 10

            if(milliseconds === 1000){
                seconds++
                milliseconds = 0
            }

            if(seconds === 60){
                minutes++
                seconds = 0
            }

            minutesEl.textContent = formatTime(minutes)
            secondsEl.textContent = formatTime(seconds)
            millisecondsEl.textContent = milliseconds
        }
        
    }, 10)

}


function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

function formatmillecons(time){
    return time < 100 ? time.padStart(3, '0') : time
}