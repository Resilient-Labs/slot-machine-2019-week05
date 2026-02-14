//Build a simple slot machine with minimum 5 items per reel and 3 reels - user should be able to bet min or max and have their total update
//built with help & looking online

//Each slot with a random number 1-7
// let slotOne = Math.floor((Math.random() * 7) + 1);
// let slotTwo = Math.floor((Math.random() * 7) + 1);
// let slotThree = Math.floor((Math.random() * 7) + 1);
let minBet = 5
let money = 100
let maxBet = money

//everytime someone presses runSlot button, they input a bet number AND if they win, that number increases by that bet amount, if they LOSE that number decreases by that bet amount. 
function betMin(){
    const betInput = document.getElementById('bet');
    betInput.value = '5';
}
function betMax(){
    const betInput = document.getElementById('bet');
    betInput.value = '25';
}

function runSlot(){
    
    let bet = document.getElementById('bet').value
    document.getElementById("munny").textContent = money
    let slotOne = Math.floor((Math.random() * 5) + 1);
    let slotTwo = Math.floor((Math.random() * 5) + 1);
    let slotThree = Math.floor((Math.random() * 5) + 1);

 //code for jackpot
    if(slotOne == slotTwo && slotTwo == slotThree){
        
        document.getElementById("slotOne").textContent =`slot: ${slotOne}`
        document.getElementById("slotTwo").textContent =`slot: ${slotTwo}`
        document.getElementById("slotThree").textContent =`slot: ${slotThree}`
        document.getElementById("result").textContent = 'you win'
        money=money+Number(bet) //Or money + (number(bet)*1.5)
        console.log(money)
        document.getElementById("munny").textContent = `Total Money: ${money}`        
        if (money == 0 || money < minBet){
            document.getElementById("result").textContent ="Game Over"
        }
        // console.log('you win')
    }else{
        
        document.getElementById("slotOne").textContent =`slot: ${slotOne}`
        document.getElementById("slotTwo").textContent =`slot: ${slotTwo}`
        document.getElementById("slotThree").textContent =`slot: ${slotThree}`
        document.getElementById("result").textContent = 'you lose'
        money-=bet
        console.log(money)
        document.getElementById("munny").textContent = `Total Money: ${money}`
        if (money == 0 || money < minBet){
            document.getElementById("result").textContent ="Game Over"
        }
        // console.log('you lose')
    }
    // return(slotOne == slotTwo && slotTwo == slotThree)
        // console.log('you win')
}


//if "you lose", then bet - 


    
//Now add style and symbols, have random numbers working and if they match you win your bet. & More