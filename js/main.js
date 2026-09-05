document.querySelector('#spin').addEventListener('click', playerSpinsSlot)
document.querySelector('#lowBet').addEventListener('click', playerBetsLow)
document.querySelector('#highBet').addEventListener('click', playerBetsHigh)

let playerScore = 1000;
let bet = 0;

let reelItems =
	["🦩", "🦅", "🦉", "🦜", "🦤"]


let balanceDisplay = document.querySelector('#balance')

let statusDisplay = document.querySelector('#status')

let reelContainers = document.querySelectorAll('.reelContainer')

function displayCompleteMessage(message) {
    statusDisplay.textContent = message
}


function playerBetsLow() {
    bet = 5
    displayCompleteMessage("Current bet: $5")
}

function playerBetsHigh() {
    bet = 50
    displayCompleteMessage("Current bet: $50")
}

function getRandomBird() {
    let randomNumber = Math.floor(Math.random() * reelItems.length)

    return reelItems[randomNumber]
}

function playerSpinsSlot() {
    if (bet === 0){
        displayCompleteMessage("Place a bet before spinning!")
        return
    }

    if (playerScore < bet) {
        displayCompleteMessage("You don't have enough money!")
        return
    }

    playerScore = playerScore - bet

    let bird1 = getRandomBird()

    let bird2 = getRandomBird()

    let bird3 = getRandomBird()

    reelContainers[0].textContent = bird1
    reelContainers[1].textContent = bird2
    reelContainers[2].textContent = bird3

    if (bird1 === bird2 && bird2 === bird3) {
        let winnings = bet * 10 
        playerScore += winnings
        displayCompleteMessage("JACKPOT!")
    } else if (bird1 === bird2 || bird2 === bird3 || bird1 === bird3) {
        let winnings = bet * 2
        playerScore += winnings
        displayCompleteMessage("Two birds matched!")
    } else {
        displayCompleteMessage("No match. Try again!")
    }

    balanceDisplay.innerText = `Balance: $${playerScore}`

    if (playerScore <= 0) {
        displayCompleteMessage("Game Over!")
        document.querySelector('#spin').disabled = true 

    console.log(bird1, bird2, bird3)
}

bet = 0

}