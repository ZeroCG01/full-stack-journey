let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById ("guest-score")

let homeScores = 0
let guestScores = 0


function incrementHome (points) {
    homeScores += points
    homeScore.textContent = homeScores;
}
function incrementGuest (points) {
    guestScores += points
    guestScore.textContent = guestScores;
}