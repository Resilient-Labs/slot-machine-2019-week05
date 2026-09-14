// alert('works')
/*Build a simple slot machine with minimum 5 items per reel and 3 reels - user should be able to bet min or max and have their total update*/
//three reels and 5 items per reel
//reel spinning
//fund balance display (should also +-*), can not play with neg. or 0 balance
//legend?
//buttons (spin, min, max bets, deposit? withdrawl/reset)
//emojis for reel slots 👻👽💩🥇🥉

const items = ['👻', '👽', '💩', '🥇', '🥉'];
const reel1 = document.querySelector('.reel1');
const reel2 = document.querySelector('.reel2');
const reel3 = document.querySelector('.reel3');
const spinButton = document.querySelector('.spin');
const displayFunds = document.querySelector('.displayFunds');
const displayBet = document.querySelector('.displayBet');
const betMinButton = document.querySelector('.betMin');
const betMaxButton = document.querySelector('.betMax');
let funds = 500;
let currentBet = 5;

//random item in reel function
function randomItemInSlot(){
    const randomItem = Math.floor(Math.random() * items.length);
    return items[randomItem];
}

//console.log(randomItemInSlot());


function spin() {

    if (funds <= 0) {
        alert('No funds to play!');
        return;
    }

    if (currentBet > funds) {
        alert('You do not have enough funds!')
        return;
    }

    subtractFunds();

    const result1 = randomItemInSlot();
    const result2 = randomItemInSlot();
    const result3 = randomItemInSlot();

    reel1.textContent = result1;
    reel2.textContent = result2;
    reel3.textContent = result3;
    
    if (result1 === result2 && result1 === result3) {
        addFunds(currentBet * 10);
        alert('🤑💰JACKPOT WINNER!🤑💰');
    }
}

function setMinBet() {
    currentBet = 5;
    updateFundsDisplay();
}

function setMaxBet() {
    currentBet = 20;
    updateFundsDisplay();
}


function addFunds(amount){
    funds += amount;
    updateFundsDisplay();
}


function subtractFunds(){
    funds -= currentBet;
    updateFundsDisplay();
}

//updates fund display
function updateFundsDisplay() {
    displayFunds.textContent = `$${funds}`;
    displayBet.textContent = `$${currentBet}`;
}
updateFundsDisplay();

//event listeners

spinButton.addEventListener('click',spin);
betMaxButton.addEventListener('click', setMaxBet);
betMinButton.addEventListener('click', setMinBet);
