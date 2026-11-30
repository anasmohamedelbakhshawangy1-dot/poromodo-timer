let time = 25 * 60;
let timerInterval;
const timerDisplay = document.getElementById('timer');
const message = document.getElementById('message');

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  if (seconds < 10) seconds = '0' + seconds;
  timerDisplay.textContent = minutes + ':' + seconds;
}

document.getElementById('start').onclick = function() {
  if (timerInterval) return;
  message.style.display = 'none';
  timerInterval = setInterval(() => {
    time--;
    updateDisplay();
    if (time <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      // صوت المنبه
      let audio = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
      audio.play();
      // الرسالة
      message.style.display = 'block';
      message.textContent = '🔔 الوقت خلص! قوم اتحرك يا بطل!';
      time = 25 * 60;
    }
  }, 1000);
};

document.getElementById('pause').onclick = function() {
  clearInterval(timerInterval);
  timerInterval = null;
};

document.getElementById('reset').onclick = function() {
  clearInterval(timerInterval);
  timerInterval = null;
  time = 25 * 60;
  updateDisplay();
  message.style.display = 'none';
};
updateDisplay();