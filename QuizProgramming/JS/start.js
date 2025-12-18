"use strict";
const username = document.getElementById('usernameText');
// selecionar pelo nome da classe (o botão não tem id no HTML)
const btnStart = document.querySelector('.btnStart');
const title = document.getElementById('titleText');

if (btnStart) {
    btnStart.addEventListener('click', (e) => {
     window.location.href = 'questions.html';
    });
} else {
    // debug leve caso o botão não seja encontrado
    alert('Button .btnStart not found — click not registered.');
}

const Option1 = document.getElementById('btnOption1');
const Option2 = document.getElementById('btnOption2');
const Option3 = document.getElementById('btnOption3');
const Option4 = document.getElementById('btnOption4');

Option1.addEventListener('click', (e) => {
    document.querySelector("h1").textContent = "Wrong Answer!";
});


Option2.addEventListener('click', (e) => {
    alert('You selected Option 2');
});

Option3.addEventListener('click', (e) => {
    alert('You selected Option 3');
});