//Declared a variable and assigned it a value
const minAmount = 5
const maxAmount = 50
let wallet = 500

//Referenced IDs from my html and added an event listener to click button
document.querySelector("#min").addEventListener("click", min);
document.querySelector("#max").addEventListener("click", max);
document.querySelector("#wallet").innerHTML = wallet;

// 
function min(){
    let slotOne = Math.floor(Math.random(5) * (5));
	let slotTwo = Math.floor(Math.random(5) * (5));
    let slotThree = Math.floor(Math.random(5) * (5));
    document.querySelector("#slotOne").innerHTML = slotOne;
    document.querySelector("#slotTwo").innerHTML = slotTwo;
    document.querySelector("#slotThree").innerHTML = slotThree;
    if(slotOne === slotTwo === slotThree){
        wallet = wallet + minAmount * 2
        document.querySelector("#wallet").innerHTML = wallet;
    }else{
        wallet = wallet - minAmount
        document.querySelector("#wallet").innerHTML = wallet;
    }
}

function max(){
    let slotOne = Math.floor(Math.random(5) * (5));
    let slotTwo = Math.floor(Math.random(5) * (5));
    let slotThree = Math.floor(Math.random(5) * (5));
    document.querySelector("#slotOne").innerHTML = slotOne;
    document.querySelector("#slotTwo").innerHTML = slotTwo;
    document.querySelector("#slotThree").innerHTML = slotThree;
    if(slotOne === slotTwo === slotThree){
        wallet = wallet + maxAmount * 2
        document.querySelector("#wallet").innerHTML = wallet;
    }else{
        wallet = wallet - maxAmount
        document.querySelector("#wallet").innerHTML = wallet;
    }
} 







