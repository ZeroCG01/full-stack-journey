let hands = ["rock", "paper", "scissor"]

// Create a function that returns a random item from the array

function littleGame(){
    let random = Math.floor(Math.random() * 3);
    return hands[random]
}

console.log(littleGame());
