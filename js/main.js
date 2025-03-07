
let winnings = 0;
let currentBet = 0;
let balance = 0;
let symbols = [
    'img/rc.png',
    'img/jiggle.gif',
    'img/dance.gif',
    'img/bite.gif',
    'img/roll.gif',
];

document.getElementById('load').addEventListener('click', loadCash);
document.getElementById('spin').addEventListener('click', spin);
document.getElementById('cashout').addEventListener('click', () => {
    if (winnings > 0) {
        alert(`You got scammed of ${winnings}`);
        winnings = 0;
        document.getElementById('winnings').innerHTML = winnings;
    }
});
document.querySelector('.manual').addEventListener('click', () => {
    document.querySelector('.manual + div').classList.toggle('hide');
});

let bet = document.getElementById('bets')


function loadCash() {
    balance += 100;
    if (winnings > 100) {
        winnings -= 100;
        document.getElementById('winnings').innerHTML = winnings;
    }
    document.getElementById('balance').innerHTML = balance;
}

function spin() {
    if (currentBet === 0) {
        alert('Please select a bet amount');
    } else if (balance < currentBet) {
        alert('You do not have enough balance to place this bet please use load');
    } else {
        balance -= currentBet;
        document.getElementById('balance').innerHTML = balance;

        let slot1 = Math.floor(Math.random() * 5);
        let slot2 = Math.floor(Math.random() * 5);
        let slot3 = Math.floor(Math.random() * 5);
        // Math.floor go brr

        document.getElementById('slot1').src = symbols[slot1];
        document.getElementById('slot2').src = symbols[slot2];
        document.getElementById('slot3').src = symbols[slot3];

        let currentWin = 0;
        if (slot1 === slot2 && slot2 === slot3) {
            if (slot1 === 4) {
                currentWin += 50;
            } else if (slot1 === 3) {
                currentWin += 20;
            } else if (slot1 === 2) {
                currentWin += 10;
            } else if (slot1 === 1) {
                currentWin += 5;
            } else if (slot1 === 0) {
                currentWin += 1;
            }
            console.log(`You won ${currentWin * currentBet}`);
            winnings += currentWin * currentBet;
            document.getElementById('balance').innerHTML = balance;
            document.getElementById('winnings').innerHTML = winnings;
        }
    }
}

bet.addEventListener('click', (e) => {
    if (e.target.id === 'one') {
        currentBet = 1;
        document.getElementById('currentBet').innerHTML = currentBet;
    } else if (e.target.id === 'five') {
        currentBet = 5;
        document.getElementById('currentBet').innerHTML = currentBet;
    } else if (e.target.id === 'ten') {
        currentBet = 10;
        document.getElementById('currentBet').innerHTML = currentBet;
    } else if (e.target.id === 'max') {
        currentBet = balance;
        document.getElementById('currentBet').innerHTML = currentBet;
    }
});
