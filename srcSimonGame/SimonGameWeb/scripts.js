const colors = ["green", "red", "yellow", "blue"];
let sequence = [];
let playerSequence = [];
let level = 0;
let canClick = false;
let flashSpeed = 500; // กำหนดความเร็วในการแสดงสี (ค่าต่ำลง = เร็วขึ้น)

const statusText = document.getElementById("status");
const startButton = document.getElementById("start-btn");
const buttons = document.querySelectorAll(".color-btn");

startButton.addEventListener("click", startGame);
buttons.forEach(button => button.addEventListener("click", handlePlayerClick));

function startGame() {
    sequence = [];
    playerSequence = [];
    level = 0;
    statusText.textContent = "GAME STARTING... 🎮🔥";
    nextLevel();
}

 
function nextLevel() {
    playerSequence = [];
    level++;
    statusText.textContent = `LEVEL ${level}`;
    sequence.push(colors[Math.floor(Math.random() * 4)]);
    canClick = false;
    showSequence();
}

function showSequence() {
  let i = 0;
  const interval = setInterval(() => {
      if (i >= sequence.length) {
          clearInterval(interval);
          canClick = true;
          statusText.textContent = "PRESS THE BUTTONS IN ORDER! 🎮🔢";
          return;
      }
      flashButton(sequence[i]);
      i++;
  }, flashSpeed); // ใช้ flashSpeed กำหนดความเร็ว
}

function flashButton(color) {
  const button = document.getElementById(color);
  button.classList.add("active");
  playSound(color); // เล่นเสียงตอนปุ่มกระพริบ
  setTimeout(() => button.classList.remove("active"), 500);
}

function handlePlayerClick(event) {
  if (!canClick) return;

  const color = event.target.dataset.color;
  playerSequence.push(color);
  flashButton(color);
  playSound(color); // เล่นเสียงเมื่อผู้เล่นกดปุ่ม

  if (playerSequence[playerSequence.length - 1] !== sequence[playerSequence.length - 1]) {
    statusText.textContent = "OOPS! PRESS ' START ' TO RESTART! 🔄";
    canClick = false;
    return;
  }

  if (playerSequence.length === sequence.length) {
    statusText.textContent = "CORRECT! MOVING TO THE NEXT LEVEL... 🎉🚀";
    setTimeout(nextLevel, 1000);
  }
}
function playSound(color) {
    const sound = document.getElementById(`${color}-sound`);
    if (sound) {
    sound.currentTime = 0; // รีเซ็ตเสียงให้เริ่มใหม่ทุกครั้ง
    sound.play();
    }
}

