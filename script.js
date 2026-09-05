let credits = 100


let bet = 5

document.querySelector('#minBet').addEventListener('click', minBet)

function minBet() {
  bet = 5
  document.querySelector('#bet').innerText= bet
}


document.querySelector('#maxBet').addEventListener('click', maxBet)

function maxBet() {
  bet = 50
  document.querySelector('#bet').innerText= bet
}


document.querySelector('#spin').addEventListener('click', spinReels)

function spinReels(){
   let icons = ['/dinosuar.svg' ,
               '/Heart--Streamline-Block-Free.svg',
               '/Casino-Lucky-7--Streamline-Ultimate.png',
               '/money.svg',
              '/Plane-Trip-Return-1--Streamline-Ultimate.png']
  let randomNumber = Math.random() // this going to generate a  partical number btn 0 and 1 thid will be attached to the reel so everytime i spin a new number comes out
  console.log(randomNumber)

randomNumber = randomNumber * 5 // muliply by 5 because there are 5 items in my array

randomNumber = Math.floor(randomNumber) // will round a decimal pont down to fit a number in my array so example is 0.610(<--Math.random()) × 5 = 3.05<--- a decimal is not in the array just whole numbers assigned to each item
 document.querySelector('#reel1').src = icons[randomNumber]

let randomNumber2 = Math.random()
randomNumber2 = randomNumber2 * 5
randomNumber2 = Math.floor(randomNumber2)
document.querySelector('#reel2').src = icons[randomNumber2]


let randomNumber3 = Math.random()
randomNumber3 = randomNumber3 * 5
randomNumber3 = Math.floor(randomNumber3)
document.querySelector('#reel3').src = icons[randomNumber3]



if (randomNumber === randomNumber2 && randomNumber2 === randomNumber3 || randomNumber2 === randomNumber3  || randomNumber === randomNumber3 ) {

 let winnings = bet * 3
credits = credits + winnings
    document.querySelector('#credits').innerText = credits
document.querySelector('#message').innerText = 'YAY YOU WON!'

}

else 
{document.querySelector('#message').innerText = 'BOO! YOU LOSE!'
  
}
if (credits >= bet) {
 credits = credits - bet
  document.querySelector('#credits').innerText = credits

}
else{
  document.querySelector('#message').innerText = 'NOT ENOUGH CREDITS!'
}
  

  
}
document.querySelector('#reset').addEventListener('click', resetGame)
  function resetGame() {
  credits = 100
  document.querySelector('#credits').innerText = credits
bet = 5
  document.querySelector('#bet').innerText = bet

  document.querySelector('#message').innerText = ''
}