// ---- ELEMENTS ----
const pads = document.querySelectorAll('.pad');
const statusEl = document.getElementById('status');
const startBtn = document.getElementById('start');
const nameForm = document.getElementById('nameForm');
const playerNameInput = document.getElementById('playerName');
const submitScoreBtn = document.getElementById('submitScore');

// ---- STATE ----
let state = 'idle';
let sequence = [];
let playerIndex = 0;
let playbackTimer = null;
let nextRoundTimer = null;
let flashTimers = [];
let gameStartTime = null;
let gameEndTime = null;

function changeColors() {
  const colors = ['#e63946', '#2a9d8f', '#e9c46a', '#f4a261', '#457b9d'];
  document.getElementById('pad-tl').style.setProperty('--btn-bg', colors[0]);
  document.getElementById('pad-tr').style.setProperty('--btn-bg', colors[1]);
  document.getElementById('pad-bl').style.setProperty('--btn-bg', colors[2]);
  document.getElementById('pad-br').style.setProperty('--btn-bg', colors[3]);
}

// ---- TIMER CLEANUP ----
function clearTimers() {
  clearInterval(playbackTimer);
  playbackTimer = null;
  clearTimeout(nextRoundTimer);
  nextRoundTimer = null;
  flashTimers.forEach(function (t) { clearTimeout(t); });
  flashTimers = [];
}

// ---- PAD CLASS HELPERS ----
function resetPadClasses() {
  pads.forEach(function (pad) {
    pad.classList.remove('active');
    pad.classList.remove('hidden');
  });
}

function setAllHidden(hidden) {
  pads.forEach(function (pad) {
    if (hidden) {
      pad.classList.add('hidden');
    } else {
      pad.classList.remove('hidden');
    }
  });
}

// ---- HELPERS ----
function randomColor() {
  const places = ['tl', 'tr', 'bl', 'br'];
  const pick = Math.floor(Math.random() * 4);
  return places[pick];
}

function flashPad(place) {
  const pad = document.getElementById('pad-' + place);
  pad.classList.add('active');
  const t = setTimeout(function () {
    pad.classList.remove('active');
  }, 400);
  flashTimers.push(t);
}
  
// ---- START / ROUNDS ----
startBtn.addEventListener('click', startGame);

function startGame() {
  clearTimers();
  resetPadClasses();
  sequence = [];
  playerIndex = 0;
  gameStartTime = Date.now();
  gameEndTime = null;
  nameForm.style.display = 'none';
  nextRound();
}

function nextRound() {
  sequence.push(randomColor());
  playerIndex = 0;
  statusEl.textContent = 'Round ' + sequence.length;
  playSequence();
}

// ---- PLAYBACK ----
function playSequence() {
  state = 'showing';
  setAllHidden(true);

  let i = 0;
  playbackTimer = setInterval(function () {
    flashPad(sequence[i]);
    i++;
    if (i >= sequence.length) {
      clearInterval(playbackTimer);
      playbackTimer = null;
      setTimeout(function () {
        setAllHidden(false);
        state = 'input';
        statusEl.textContent = 'Your turn';
      }, 600);
    }
  }, 700);
}

// ---- INPUT ----
pads.forEach(function (pad) {
  pad.addEventListener('click', function () {
    if (state !== 'input') return;
    handleInput(pad.dataset.color);
  });
});

function handleInput(color) {
  flashPad(color);

  if (color === sequence[playerIndex]) {
    playerIndex++;

    if (playerIndex === sequence.length) {
      state = 'showing';
      statusEl.textContent = 'Nice!';
      nextRoundTimer = setTimeout(nextRound, 900);
    }
  } else {
    gameOver();
  }
}

// ---- GAME OVER ----
function gameOver() {
  clearTimers();
  resetPadClasses();
  gameEndTime = Date.now();
  state = 'idle';
  statusEl.textContent = 'Wrong! You reached round ' + (sequence.length - 1);
  nameForm.style.display = 'block';
  playerNameInput.value = '';
  playerNameInput.focus();
}

function submitScore() {
  const name = playerNameInput.value.trim();
  if (name === '') {
    alert('Please enter a name');
    return;
  }

  const durationMs = gameEndTime - gameStartTime;
  const durationSeconds = Math.round(durationMs / 1000);

  const colorLetters = { green: 'g', red: 'r', yellow: 'y', blue: 'b' };
  const letters = sequence.map(function (color) {
    return colorLetters[color];
  });

  const payload = {
    'name': name,
    'score': sequence.length - 1,
    'time': durationSeconds,
    'sequence': sequence,
  };

  saveScore(payload);
  nameForm.style.display = 'none';
  statusEl.textContent = 'Score submitted!';
}

function saveScore(payload) {
  console.log(payload);
  fetch('http://10.0.30.11:5000/api/addtoruninfo', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)

    // if (!res.ok) throw new Error('Save failed: ' + res.status);
    // return res.json();
  })
  // .then(response => response.json())
  // .then(function (data) {
  //   console.log('Saved:', data);
  // })
  .catch(function (err) {
    console.error('Save error:', err);
    statusEl.textContent = 'Save failed — try again';
    nameForm.style.display = 'block';
  });
}

submitScoreBtn.addEventListener('click', submitScore);

playerNameInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') submitScore();
});
