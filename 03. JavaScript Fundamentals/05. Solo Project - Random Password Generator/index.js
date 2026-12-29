const characters = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T",
  "U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s",
  "t","u","v","w","x","y","z","0","1","2","3","4","5","6","7","8","9","~","`","!","@",
  "#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|"," : ",";","<",">",".","?",
  "/"
];

let btnGenerate = document.getElementById("btn-generate");
let kotak1 = document.getElementById("kotak-1");
let kotak2 = document.getElementById("kotak-2");
let inputEl = document.getElementById("length-input")

btnGenerate.addEventListener("click", function(){
  let length = Number(inputEl.value);
  kotak1.textContent = generatePassword(length);
  kotak2.textContent = generatePassword(length);
})

function generatePassword (length){
  let password = ""
  for (let i = 0; i < length; i++ ){
    let random = Math.floor(Math.random() * characters.length)

    password += characters[random]
  }
  return password
}