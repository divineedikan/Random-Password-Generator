let passwordoneE1 = document.getElementById("password1")
let passwordtwoE1 = document.getElementById("password2")

let characters = [
  'a','b','c','d','e','f','g','h','i','j','k','l','m',
  'n','o','p','q','r','s','t','u','v','w','x','y','z',
  'A','B','C','D','E','F','G','H','I','J','K','L','M',
  'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
  '0','1','2','3','4','5','6','7','8','9',
  '!','@','#','$','%','^','&','*','(',')','_','+','-',
  '=','[',']','{','}','|',';',':','\'','"',',','.','<',
  '>','/','?','`','~'
];



function randomPasswordGenerator(length){
    let password = "";
    for (let i = 0;i<length; i++){
        let randomnumbers = Math.floor(Math.random()*characters.length)
        password += characters[randomnumbers]
    }
    return password
}

function randomer(){ 
    passwordoneE1.textContent =  randomPasswordGenerator(15)
    passwordtwoE1.textContent = randomPasswordGenerator(15)
}

