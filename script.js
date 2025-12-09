const minuteslabel = document.getElementById('minutes');
const secondslabel = document.getElementById('seconds');
const milisecondslabel = document.getElementById('miliseconds');

const startButton = document.getElementById('startBtn');
const stopButton = document.getElementById('stopBtn');
const pauseButton = document.getElementById('pauseBtn');
const resetButton = document.getElementById('resetBtn');

const lapList = document.getElementById('laplist');

// ----- Sounds -----
const startSound = new Audio('start.mp3');
const stopSound  = new Audio('stop.mp3');
const pauseSound = new Audio('pause.mp3');
const resetSound = new Audio('reset.mp3');

// stopwatch Variables
let minutes = 0;
let seconds = 0;
let miliseconds = 0;
let interval;

// ----- Event Listeners -----
startButton.addEventListener('click', () => {
    startSound.play().catch(()=>{}); // avoid errors if audio cannot play
    startTimer();
});

stopButton.addEventListener('click', () => {
    stopSound.play().catch(()=>{});
    stopTimer();
});

pauseButton.addEventListener('click', () => {
    pauseSound.play().catch(()=>{});
    pauseTimer();
});

resetButton.addEventListener('click', () => {
    resetSound.play().catch(()=>{});
    resetTimer();
});

// ----- Timer Functions -----
function startTimer(){
    if(!interval) { // prevent multiple intervals
        interval = setInterval(updateTimer, 10);
        startButton.disabled = true;
        // Optional: Highlight button for mobile feedback
        startButton.style.backgroundColor = '#505c2b';
    }
}

function stopTimer(){
    clearInterval(interval);
    interval = null;
    addtoLapList();
    resetTimerData();
    startButton.disabled = false;
}

function pauseTimer(){
    clearInterval(interval);
    interval = null;
    startButton.disabled = false;
}

function resetTimer(){
    clearInterval(interval);
    interval = null;
    resetTimerData();
    startButton.disabled = false;
}

// ----- Update & Display -----
function updateTimer(){
    miliseconds++;
    if(miliseconds === 100){
        miliseconds = 0;
        seconds++;
        if(seconds === 60){
            seconds = 0;
            minutes++;
        }
    }
    displayTimer();
}

function displayTimer(){
    milisecondslabel.textContent = padTime(miliseconds);
    secondslabel.textContent = padTime(seconds);
    minuteslabel.textContent = padTime(minutes);
}

function padTime(time){
    return time.toString().padStart(2,'0');
}

function resetTimerData(){
    minutes = 0;
    seconds = 0;
    miliseconds = 0;
    displayTimer();
}

// ----- Lap List -----
function addtoLapList(){
    const lapTime = `${padTime(minutes)}:${padTime(seconds)}:${padTime(miliseconds)}`;
    const listItem = document.createElement("li");
    listItem.innerHTML = `<span>Lap ${lapList.childElementCount + 1}: </span>${lapTime}`;
    lapList.appendChild(listItem);
    // scroll lap list to bottom on mobile
    listItem.scrollIntoView({ behavior: 'smooth' });
}

// ----- Screenshot Button -----
document.getElementById("screenshotBtn").addEventListener("click", () => {
    html2canvas(document.getElementById("stopwatchArea")).then(canvas => {
        const link = document.createElement("a");
        link.download = "stopwatch.png";
        link.href = canvas.toDataURL();
        link.click();
    });
});

// ----- Mobile Touch Optimization -----
// Optional: Increase touch area for small screens
[...document.querySelectorAll('button')].forEach(btn => {
    btn.addEventListener('touchstart', () => btn.classList.add('active'));
    btn.addEventListener('touchend', () => btn.classList.remove('active'));
});
