'use strict';

let totalScores, currentScore, activePlayer, playing;

const totalScorebtn0 = document.querySelector('#score--0');
const totalScorebtn1 = document.getElementById('score--1');

const Currentbtn0 = document.querySelector('#current--0');
const Currentbtn1 = document.querySelector('#current--1');

const rollDicebtn = document.querySelector('.btn--roll');
const holdbtn = document.querySelector('.btn--hold');
const newbtn = document.querySelector('.btn--new');

const diceImg = document.querySelector('.dice');

function init() {
  totalScores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;
  diceImg.classList.add('hidden');

  totalScorebtn0.textContent = 0;
  totalScorebtn1.textContent = 0;

  Currentbtn0.textContent = 0;
  Currentbtn1.textContent = 0;

  document.querySelector(`.player--0`).classList.add('player--active');
  document.querySelector(`.player--1`).classList.remove('player--active');

  document.querySelector(`.player--0`).classList.remove('player--winner');
  document.querySelector(`.player--1`).classList.remove('player--winner');
}

init();

function switchtPlayer() {
  document.querySelector('.player--0').classList.toggle('player--active');
  document.querySelector('.player--1').classList.toggle('player--active');
  activePlayer = activePlayer === 0 ? 1 : 0;
}

rollDicebtn.addEventListener('click', function () {
  if (playing) {
    diceImg.classList.remove('hidden');
    const diceRoll = Math.trunc(Math.random() * 6) + 1;
    diceImg.src = `dice-${diceRoll}.png`;
    if (diceRoll !== 1) {
      currentScore += diceRoll;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      currentScore = 0;
      document.getElementById(`current--${activePlayer}`).textContent = 0;
      switchtPlayer();
    }
  }
});

holdbtn.addEventListener('click', function () {
  if (playing) {
    totalScores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      totalScores[activePlayer];
    if (totalScores[activePlayer] >= 20) {
      document.querySelector('.player--0').classList.remove('player--active');
      document.querySelector('.player--1').classList.remove('player--active');
      playing = 0;
      diceImg.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
    } else {
      currentScore = 0;
      document.getElementById(`current--${activePlayer}`).textContent = 0;
      switchtPlayer();
    }
  }
});

newbtn.addEventListener('click', function () {
  init();
});
