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