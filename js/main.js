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

function minCheckWin(slotOne, slotTwo, slotThree){
    if (slotOne === slotTwo && slotTwo === slotThree){
        money+=50
        document.querySelector("#moneyStatus").innerHTML = "$" + money
        document.querySelector("h3").innerHTML=("You won!!")
    }  else {
        money-=5
        document.querySelector("#moneyStatus").innerHTML = "$" + money
        document.querySelector("h3").innerHTML=("Try again..")
    }
}

function maxCheckWin(slotOne, slotTwo, slotThree){
    if (slotOne === slotTwo && slotTwo === slotThree){
        money+=500
        document.querySelector("#moneyStatus").innerHTML = "$" + money
        document.querySelector("h3").innerHTML=("You won!!")
    } else {
        money-=50
        document.querySelector("#moneyStatus").innerHTML = "$" + money
        document.querySelector("h3").innerHTML=("Try again..")
    }
}
