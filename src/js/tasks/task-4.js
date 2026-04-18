// Счетчик состоит из спана и кнопок, которые должны увеличивать и уменьшать значение счетчика на 1.

// Создай переменную counterValueв которой будет храниться текущее значение счетчика.
// Создай функции incrementи decrementдля увеличения и уменьшения значения счетчика.
// Добавь слушатели кликов на кнопки, вызовы функций и обновление интерфейса

const add = document.querySelector(`[data-action="increment"]`);
const span = document.querySelector("#value");
const min = document.querySelector(`[data-action="decrement"]`);

let counterValue = 0;

const minNum = 0;
const maxNum = 255;

let randomRGB = "";

const handleBtnClickAdd = () => {
  counterValue += 1;
  span.textContent = counterValue;
  span.style.color = randomRGB;
  const randomNumbersRed = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  const randomNumbersGreen = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  const randomNumbersBlue = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  randomRGB = `rgb(${randomNumbersRed}, ${randomNumbersGreen}, ${randomNumbersBlue})`;
};
add.addEventListener("click", handleBtnClickAdd);

const handleBtnClickMin = () => {
  counterValue -= 1;
  span.textContent = counterValue;
  span.style.color = randomRGB;
  const randomNumbersRed = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  const randomNumbersGreen = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  const randomNumbersBlue = Math.floor(
    Math.random() * (maxNum - minNum + 1) + minNum,
  );
  randomRGB = `rgb(${randomNumbersRed}, ${randomNumbersGreen}, ${randomNumbersBlue})`;
};
min.addEventListener("click", handleBtnClickMin);
