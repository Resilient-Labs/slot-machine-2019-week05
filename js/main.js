let balance = 1000

const symbols = [
  '🍒',
  '🍋',
  '🔔',
  '💎',
  '7️⃣'
]


document
  .querySelector('#minBet')
  .addEventListener('click', betFive)


document
  .querySelector('#maxBet')
  .addEventListener('click', betFifty)


function betFive() {

  if (balance >= 5) {
    playGame(5)
  } else {
    document.querySelector('#message').innerText =
      'Not enough money to make this bet.'
  }

}


function betFifty() {

  if (balance >= 50) {
    playGame(50)
  } else {
    document.querySelector('#message').innerText =
      'Not enough money to make this bet.'
  }

}


function playGame(bet) {

  balance = balance - bet


  const reelOne =
    symbols[
      Math.floor(
        Math.random() * symbols.length
      )
    ]


  const reelTwo =
    symbols[
      Math.floor(
        Math.random() * symbols.length
      )
    ]


  const reelThree =
    symbols[
      Math.floor(
        Math.random() * symbols.length
      )
    ]


  document.querySelector('#reelOne').innerText =
    reelOne

  document.querySelector('#reelTwo').innerText =
    reelTwo

  document.querySelector('#reelThree').innerText =
    reelThree


  if (
    reelOne === reelTwo &&
    reelTwo === reelThree
  ) {

    if (bet === 5) {

      balance = balance + 100

      document.querySelector('#message').innerText =
        'Jackpot! You won $100!'

    } else {

      balance = balance + 500

      document.querySelector('#message').innerText =
        'Jackpot! You won $500!'

    }

  } else {

    document.querySelector('#message').innerText =
      'No match. Try again!'

  }


  document.querySelector('#balance').innerText =
    balance

}