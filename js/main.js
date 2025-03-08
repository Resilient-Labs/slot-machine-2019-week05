document.querySelector("#minPlayerBet").addEventListener('click', minPlayerBet)
document.querySelector("#maxPlayerBet").addEventListener('click', maxPlayerBet)

let money = 500

function randomSlot(){
    let randomNumber = Math.random()
    let slotReel= "🍎 apple"
    if(randomNumber <.20){
        slotReel="🍊 orange"
     } else if (randomNumber <.40){
        slotReel="🍌 banana"
      } else if (randomNumber <.60){
         slotReel="🍇 grape"
      } else if (randomNumber <.80){
         slotReel="🫐 blueberry"
    } return slotReel
}

function minCheckWin(slotOne, slotTwo, slotThree){
    if (slotOne === slotTwo && slotTwo === slotThree){
        money+=50
        document.querySelector("#moneyStatus").innerHTML = money
        document.querySelector("h3").innerHTML=("You won!!")
        console.log(money)
    }  else {
        money-=5
        document.querySelector("#moneyStatus").innerHTML = money
        document.querySelector("h3").innerHTML=("Try again..")
        console.log(money)
    }
}

function maxCheckWin(slotOne, slotTwo, slotThree){
    if (slotOne === slotTwo && slotTwo === slotThree){
        money+=500
        document.querySelector("#moneyStatus").innerHTML = money
        document.querySelector("h3").innerHTML=("You won!!")
    }  else {
        money-=50
        document.querySelector("#moneyStatus").innerHTML = money
        document.querySelector("h3").innerHTML=("Try again..")
    }
}

function minPlayerBet(){
    let slotOne = randomSlot()
    let slotTwo = randomSlot()
    let slotThree = randomSlot()
    minCheckWin(slotOne, slotTwo, slotThree)
    let results = `You got ${slotOne}, ${slotTwo}, and ${slotThree}`
    document.querySelector("h4").innerHTML = results
}

function maxPlayerBet(){
    let slotOne = randomSlot()
    let slotTwo = randomSlot()
    let slotThree = randomSlot()
    maxCheckWin(slotOne, slotTwo, slotThree)
    let results = `You got ${slotOne}, ${slotTwo}, and ${slotThree}`
    document.querySelector("h4").innerHTML = results
}

/* Pseudo Code w/ Leon

Two buttons -> one button is $5 (min) and another button is $50 (max)
spend $5 -> get $50 (10x5)
spend $50 -> get $500 (10x50)

min bet click button <- event listener that calls minbet function
max bet click button

start with 1k
    let balance = 1000


min bet function
    decrease min bet
        balance = balance - 5
    result of the spin
        math.random
            randomOne = math.random() * 5
            randomTwo = math.random() * 5
            randomThree = math.random() * 5
        display result
    add three reels in DOM/html
    document.querySelector.('#reelOne').innerText = randomOne
    document.querySelector.('#reelTwo').innerText = randomTwo
    document.querySelector.('#reelThree').innerText = randomThree
    display if they win or lose
    if reel one == reel two == reel three
        increase balance by 50 bc win
        html for display
        display 'you win!!'
    else
        display try again

Things to keep in mind:
- What can they do
- What do they expect
- What do they see
- If you have the answer then awesome, but don't put pressure on yourself when writing pseudocode -> just get close and you'll figure it out after


if math.random() = 1 display star
if interested in doing something but not sure how -> codepen and search up


to-do list;
- add something to list
- clear list
- remove item from list */