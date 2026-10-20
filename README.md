# 🎰 Slot Machine Game

A browser-based slot machine game built using HTML, CSS, and JavaScript. Players can place bets, spin three reels, and test their luck matching fruit symbols while managing their virtual balance.

### 🎮 [Play the Live Game](https://kinzarehman.github.io/Slot-Machine/)

## 🛠️ Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- 🎰 **Three Interactive Reels** — Spin three independently randomized fruit symbols.
- 💰 **Starting Balance** — Begin with $500 in virtual money.
- 🎯 **Betting Options** — Choose between $5 and $50 bets.
- 🍓 **Randomized Results** — Five possible fruit symbols appear across the reels.
- 🏆 **Winning System** — Match all three symbols to receive 5× your bet.
- 📊 **Balance Tracking** — Automatically updates your remaining balance after every spin.
- 🚨 **Insufficient Funds Alert** — Prevents bets that exceed your available balance.
- ⚡ **Instant Feedback** — Displays winning and losing messages after each spin.

## 🎲 How to Play

1. Open the [live game](https://kinzarehman.github.io/Slot-Machine/).
2. Start with a virtual balance of $500.
3. Select the **Minimum ($5)** or **Maximum ($50)** betting button.
4. Watch the three reels display randomly selected fruit symbols.
5. Match three identical symbols to win!
6. Continue playing while you have enough money to place a bet.

### 💵 Winning Rules

| Outcome | Result |
|---|---|
| 🍓 🍓 🍓 | Win 5× your bet |
| 🍉 🍉 🍉 | Win 5× your bet |
| 🍎 🍍 🍑 | Lose your bet |
| Insufficient balance | Bet rejected |

## 🧠 What I Learned

This project helped me strengthen my understanding of JavaScript fundamentals and DOM manipulation through interactive game development.

Key concepts practiced:

- **DOM Manipulation:** Updating HTML elements dynamically using `querySelector()`, `querySelectorAll()`, and `innerText`.
- **Event Listeners:** Handling user interactions with `addEventListener()`.
- **Arrays:** Storing and selecting fruit emojis from an array.
- **Randomization:** Using `Math.random()` and `Math.floor()` to generate randomized reel results.
- **Conditional Logic:** Determining wins, losses, and insufficient funds.
- **State Management:** Tracking and updating the player's balance throughout the game.
- **Functions:** Organizing game logic into reusable functions.

## 📁 Project Structure

```text
Slot-Machine/
├── index.html
├── css/
│   ├── normalize.css
│   ├── reset.css
│   └── style.css
├── js/
│   └── main.js
├── img/
└── README.md
```

## 🚀 Run Locally

Clone the repository:

```bash
git clone https://github.com/KinzaRehman/Slot-Machine.git
```

Navigate into the project:

```bash
cd Slot-Machine
```

Open `index.html` in your browser.

No dependencies or installation required.

## 🌐 Deployment

Hosted using **GitHub Pages**.

**Live Demo:** https://kinzarehman.github.io/Slot-Machine/

**Source Code:** https://github.com/KinzaRehman/Slot-Machine

## 👩‍💻 Author

**Kinza Rehman**

[GitHub](https://github.com/KinzaRehman) • [Portfolio](https://kinzarehman.vercel.app/)

---

Built with HTML, CSS, and JavaScript as part of the Resilient Coders coding curriculum.
