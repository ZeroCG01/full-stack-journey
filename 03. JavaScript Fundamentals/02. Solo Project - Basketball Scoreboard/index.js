let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById ("guest-score")

let homeEl = 0
let guestEl = 0


function incrementHome (points) {
    homeEl += points
    homeScore.textContent = homeEl;
}
function incrementGuest (points) {
    guestEl += points
    guestScore.textContent = guestEl;
}