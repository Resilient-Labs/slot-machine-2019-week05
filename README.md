# Slot Machine

A simple browser slot machine built with HTML, CSS, and JavaScript. Place a bet, spin three reels, and match all three to win.

**Live Demo**: https://lou7776.github.io/slot-machine-2019-week05/

<img width="1200" height="643" alt="Screenshot 2026-11-23 at 11 21 00 PM" src="https://github.com/user-attachments/assets/df723a8e-bdf6-4b88-bfd9-f015927f31ae" />



## How to Play

1. Enter a bet between **5** and **50**.
2. Click **Submit** to spin the reels.
3. If all three reels match, you win **2x your bet**. If not, you lose your bet.
4. Your balance updates after every spin. You start with **1000**.

## Rules

| Setting | Value |
| --- | --- |
| Starting balance | 1000 |
| Minimum bet | 5 |
| Maximum bet | 50 |
| Reels | 3 |
| Symbols per reel | 5 (A, B, C, D, E) |
| Win condition | All 3 reels match |
| Payout | Bet x 2 added to balance |

A bet is only accepted if it is at least the minimum, no more than the maximum, and no more than your current balance. Blank or non-numeric input is rejected.

## Project Structure

```
index.html     page layout (header, balance, reels, bet input, button)
style.css      styling (gradient background, centered layout, reel boxes)
js/main.js     game logic
```

## How It Works

- `runSlotMachine()` runs when the Submit button is clicked. It reads the bet from the input, converts it to a number, calls `slotMachine()`, then refreshes the balance on screen.
- `slotMachine(bet)` validates the bet, picks a random symbol for each reel, shows the reels on the page, checks for a win, updates the balance, and displays "You Win" or "You lose".
- The click handler is attached in JavaScript with `addEventListener`, so the HTML has no inline `onclick`.

## Run It

Open the HTML file in any modern browser. No install or build step needed.

## Possible Next Steps

- Show an on-screen message for invalid bets (right now it only logs to the console)
- Add payouts for partial matches
- Add a game-over message when the balance hits zero
- Add a spin animation
