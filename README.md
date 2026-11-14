# 🎰 Slot Machine

A simple slot machine with 5 items per reel and 3 reels. Built with HTML, CSS, and vanilla JavaScript. The user can bet a min or max amount and have their total update. 
### Project Description

This project is a slot machine game that runs in the browser. The user starts with a balance of 1000 and enters a minumum or maximum. Each reel lands on a random symbol, if all symbols match, your bet amount is awarded and your total increases. Otherwise, the bet amount subtracts from your total amount. The game ends when the user runs out of credits. 

### Live Link

Access this web app using the link in the About section of this repo or [**click here**](https://priscilla-ruilova.github.io/slot-machine-RC-/).

![screenshot of the webpage](/assets/SlotMachineScreenshot.png)

### Features:

- **Symbol reels** — three reels, each landing on a random symbol.
- **Betting** — choose a min or max bet amount, and the balance goes or down by that amount on each turn.
- **Running balance** — the balance updates after every bet and is displayed on the page.
- **Running out of money** — Once the total balance hits zero, an alert message pops up prompting you to refresh to start the game over.
- **Static Site** — one `index.html`, no build step, no dependencies to install.

### Tech Used:

- **Frontend:** HTML, CSS, JavaScript (vanilla, no framework)
- **Browser APIs:** `document.querySelector`, `document.getElementById`, `addEventListener`
- **Reel randomizing:**  `Math.floor()`, `Math.random()`
- **Hosting:** GitHub Pages

### Things I Learned:

- JavaScript fundamentals:
  - Picking a random symbol with `Math.random()` and `Math.floor()`.
  - Storing the reel symbols in an array..
  - How to compare the three reel results with `===` to count matches and decide the payout. Using a conditional inside a conditional. 
  - Tracking a running balance in a variable and updating it after each spin.
- Deployment:
  - Hosting a static site on GitHub Pages.
- File architecture
  - The importance of pseduocode and comments to outline the logic and direction of the project
  - Understanding that your HTML design does NOT need to come first. Sometimes its worth figuring out the logic first.

### How to Use:

1. Naviate to the [live link](https://priscilla-ruilova.github.io/slot-machine-RC-/) hosted on GitHub pages.

2. Click either the min bet or max bet button to see if you win! Monitor your total balance and choose wisely. If you run out of money. Don't worry! It's not real money and you can always refresh the page to start over. 

3. Try to build out this project yourself! 

- Step 1. Clone this repository:
```bash
git clone https://github.com/priscilla-ruilova/slot-machine-RC-.git
```

- Step 2. Navigate to the project:
```bash
cd slot-machine-RC
```

- Step 3. Open `index.html` in your browser. No dependencies or installation required.

- Step 4. Edit the styling however you want!

## Happy Coding!