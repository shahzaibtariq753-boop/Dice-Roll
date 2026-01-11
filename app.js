var dice1 = document.getElementById('dice1');
var dice2 = document.getElementById('dice2');
var totalDisplay = document.getElementById('total');
var rollBtn = document.getElementById('rollBtn');
var rollCountDisplay = document.getElementById('rollCount');
var highScoreDisplay = document.getElementById('highScore');

let rollCount = 0;
let highScore = 0;

// All possible dice faces using Font Awesome icons
const diceFaces = [
    'fa-dice-one',
    'fa-dice-two',
    'fa-dice-three',
    'fa-dice-four',
    'fa-dice-five',
    'fa-dice-six'
];


function getRandomFace() {
  return diceFaces[Math.floor(Math.random() * 6 )];
}

function rollDice() {
  // Disable button during animation
  rollBtn.disabled = true;

  // Add rolling animation
  dice1.classList.add('rolling');
  dice2.classList.add('rolling');

  // Small delay before showing final result
  setTimeout(() => {
    const face1 = getRandomFace();
    const face2 = getRandomFace();

    // Update icons
    dice1.innerHTML = `<i class="fas ${face1}"></i>`;
    dice2.innerHTML = `<i class="fas ${face2}"></i>`;

    // Calculate total
    const value1 = diceFaces.indexOf(face1) + 1;
    const value2 = diceFaces.indexOf(face2) + 1;
    const total = value1 + value2;

    totalDisplay.textContent = total;

    // Update stats
    rollCount++;
    rollCountDisplay.textContent = rollCount;

    if (total > highScore) {
      highScore = total;
      highScoreDisplay.textContent = highScore;
    }

    // Remove animation class
    dice1.classList.remove('rolling');
    dice2.classList.remove('rolling');

    // Re-enable button
    rollBtn.disabled = false;
  }, 800);
}

// Roll when clicking the button
rollBtn.addEventListener('click', rollDice);

// Optional: roll on spacebar or enter
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (!rollBtn.disabled) rollDice();
  }
});

// Initial roll when page loads
// rollDice();     