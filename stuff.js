const symbols = ['💜', '⭐', '💎', '👑', '7️⃣'];

const MIN_BET = 1;
const MAX_BET = 10;
let balance = 50; 
let currentBet = MIN_BET;

const reel1 = document.getElementById('reel1');
const reel2 = document.getElementById('reel2');
const reel3 = document.getElementById('reel3');
const spinBtn = document.getElementById('spin-btn');
const betMinBtn = document.getElementById('bet-min-btn');
const betMaxBtn = document.getElementById('bet-max-btn');
const statusMsg = document.getElementById('status-message');
const balanceDisplay = document.getElementById('balance-amount');
const betDisplay = document.getElementById('bet-amount');

betMinBtn.addEventListener('click', () => {
  currentBet = MIN_BET;
  betDisplay.textContent = `$${currentBet}`;
  betMinBtn.classList.add('active');
  betMaxBtn.classList.remove('active');
});

betMaxBtn.addEventListener('click', () => {
  currentBet = MAX_BET;
  betDisplay.textContent = `$${currentBet}`;
  betMaxBtn.classList.add('active');
  betMinBtn.classList.remove('active');
});

function getRandomSymbol() {
  const randomIndex = Math.floor(Math.random() * symbols.length);
  return symbols[randomIndex];
}

function spin() {
  if (balance < currentBet) {
    statusMsg.textContent = '❌ Not enough balance!';
    return;
  }

  balance -= currentBet;
  updateBalanceDisplay();

  spinBtn.disabled = true;
  statusMsg.textContent = 'Spinning...';

  let counter = 0;
  const totalSpins = 15;

  const interval = setInterval(() => {
    reel1.textContent = getRandomSymbol();
    reel2.textContent = getRandomSymbol();
    reel3.textContent = getRandomSymbol();
    counter++;

    if (counter >= totalSpins) {
      clearInterval(interval);
      checkWinner();
      spinBtn.disabled = false;
    }
  }, 100);
}

function checkWinner() {
  const s1 = reel1.textContent;
  const s2 = reel2.textContent;
  const s3 = reel3.textContent;

  if (s1 === s2 && s2 === s3) {
    const winAmount = currentBet * 10; 
    balance += winAmount;
    statusMsg.textContent = `🎉 JACKPOT! You won $${winAmount}! 🎉`;
  } 
  else if (s1 === s2 || s2 === s3 || s1 === s3) {
    const winAmount = currentBet * 2;
    balance += winAmount;
    statusMsg.textContent = `✨ 2-of-a-kind! You won $${winAmount}!`;
  } 
  else {
    statusMsg.textContent = 'No match. Try again!';
  }

  updateBalanceDisplay();
}

function updateBalanceDisplay() {
  balanceDisplay.textContent = `$${Math.floor(balance)}`;
}

spinBtn.addEventListener('click', spin);