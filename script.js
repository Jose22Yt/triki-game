// Lógica del juego Triki con emojis, tema y sonido

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const themeToggle = document.getElementById('themeToggle');
const soundToggle = document.getElementById('soundToggle');
const emoji1Select = document.getElementById('emoji1');
const emoji2Select = document.getElementById('emoji2');

let board = Array(9).fill(null);
let xIsNext = true;
let soundOn = true;

// Dibuja el tablero en la página
function renderBoard() {
  boardElement.innerHTML = '';
  board.forEach((cell, index) => {
    const div = document.createElement('div');
    div.className = 'cell';
    div.dataset.index = index;
    div.textContent = cell || '';
    div.addEventListener('click', handleClick);
    boardElement.appendChild(div);
  });
}

// Maneja el clic en una casilla
function handleClick(e) {
  const index = parseInt(e.currentTarget.dataset.index, 10);
  if (board[index] || calculateWinner(board)) return;
  board[index] = xIsNext ? emoji1Select.value : emoji2Select.value;
  xIsNext = !xIsNext;
  if (soundOn) playBeep();
  renderBoard();
  updateStatus();
}

// Comprueba si hay un ganador
function calculateWinner(cells) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [i, j, k] of lines) {
    if (cells[i] && cells[i] === cells[j] && cells[i] === cells[k]) {
      return cells[i];
    }
  }
  return null;
}

// Actualiza el texto de estado
function updateStatus() {
  const winner = calculateWinner(board);
  if (winner) {
    statusElement.textContent = `Ganador: ${winner}`;
  } else if (board.every((cell) => cell)) {
    statusElement.textContent = 'Empate';
  } else {
    const next = xIsNext ? 'Jugador 1' : 'Jugador 2';
    statusElement.textContent = `Turno de ${next}`;
  }
}

// Sonido simple generado con Web Audio API
function playBeep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(440, ctx.currentTime);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  setTimeout(() => {
    oscillator.stop();
    ctx.close();
  }, 100);
}

// Reiniciar el juego
restartBtn.addEventListener('click', () => {
  board = Array(9).fill(null);
  xIsNext = true;
  renderBoard();
  updateStatus();
});

// Cambiar tema claro/oscuro
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Alternar sonido activado/desactivado
soundToggle.addEventListener('click', () => {
  soundOn = !soundOn;
  soundToggle.textContent = soundOn ? 'Sonido: ON' : 'Sonido: OFF';
});

// Evitar que ambos jugadores elijan el mismo emoji
emoji1Select.addEventListener('change', () => {
  if (emoji1Select.value === emoji2Select.value) {
    // Buscar otro emoji disponible distinto
    const options = Array.from(emoji1Select.options).map((o) => o.value);
    const next = options.find((em) => em !== emoji1Select.value);
    emoji2Select.value = next;
  }
  restartBtn.click();
});
emoji2Select.addEventListener('change', () => {
  if (emoji1Select.value === emoji2Select.value) {
    const options = Array.from(emoji2Select.options).map((o) => o.value);
    const next = options.find((em) => em !== emoji2Select.value);
    emoji1Select.value = next;
  }
  restartBtn.click();
});

// Inicializar juego al cargar la página
renderBoard();
updateStatus();
