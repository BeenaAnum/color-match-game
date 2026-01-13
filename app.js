const scoreDisplay = document.getElementById('score-display');
const gameContainer =document.getElementById('game-container');
const colors =['red', 'green','yellow','blue']
let score =0;

function createColorBox(color) {
    let box = document.createElement('div')
    box.classList.add('color-block');
    box.style.backgroundColor = color;
    box.addEventListener('click',checkColor);
    gameContainer.appendChild(box)
    return box;
    
}

function checkColor(event) {
    let clickedBox = event.target;
    let randomColor = colors[Math.floor(Math.random()*colors.length)]
    if(clickedBox.style.backgroundColor === randomColor){
        score++
        scoreDisplay.textContent = `Score : ${score} `
        alert('Yay! You match the color! 🎉 ')
    }else{
        alert(`Oops! the color was ${randomColor} .Try again 😊`)
    }
}
for(let i = 0 ; i < colors.length ; i++){
 createColorBox(colors[i])
}