document.getElementById("spin-button").addEventListener("click", spinReels);

function spinReels() {
    let reels = document.querySelectorAll(".reel");

    // will loop through each reel and set a random number between 1-50
    for (let i = 0; i < reels.length; i++) {
        let randomNumber = Math.floor(Math.random() * 50) + 1; 
        reels[i].textContent = randomNumber;
    }
}
