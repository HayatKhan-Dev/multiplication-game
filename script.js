const formEl = document.querySelector('.form');
const questionEl = document.querySelector('.question');

const num1 = Math.ceil(Math.random() * 9);
const num2 = Math.ceil(Math.random() * 9);

questionEl.innerHTML = `What is ${num1} multiply by ${num2}`;

const correctAns = num1 * num2;

let scoreEl = document.querySelector('.score');
let score = JSON.parse(localStorage.getItem("score"));
if (!score) score = 0;

scoreEl.innerHTML = `score : ${score}`;

formEl.addEventListener('submit', () => {
    const inputVal = document.querySelector('.input');
    let userAns = +inputVal.value;

    if (correctAns === userAns) {
        score++;
        updateLocalStorage();
    }
    else {
        score--;
        updateLocalStorage();
    }
});

function updateLocalStorage () {
    localStorage.setItem("score", JSON.stringify(score));
}