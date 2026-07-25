import Notify from "simple-notify";
import "simple-notify/dist/simple-notify.css";

const keys = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"];

let currentKeyIndex = 0;

const keyElement = document.querySelector("#key");
const newGameButton = document.querySelector("#new-game");

let currentKey = keys[currentKeyIndex];
keyElement.textContent = currentKey;

const handlePress = (event) => {
  const pressedKey = event.key.toLowerCase();
  const isCorrect = pressedKey === currentKey;
  const lastKey = currentKeyIndex === keys.length - 1;

  if (!isCorrect) {
    new Notify({
      status: "error",
      title: "Помилка!",
      text: `Треба ${currentKey}, а ти натиснув ${pressedKey}`,
    });
    return;
  }

  if (lastKey) {
    new Notify({
      status: "success",
      title: "Гру завершено!",
      text: "Всі клавіші натиснуті правильно!",
    });

    currentKeyIndex = 0;
    return;
  }

  currentKeyIndex++;
  currentKey = keys[currentKeyIndex];
  keyElement.textContent = currentKey;
};

const handleNewGame = () => {
  currentKeyIndex = 0;
  currentKey = keys[currentKeyIndex];
  keyElement.textContent = currentKey;

  new Notify({
    status: "success",
    title: "Нова гра!",
    text: "Починай натискати клавіші.",
    autoclose: true,
  });
};

document.addEventListener("keydown", handlePress);

document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

newGameButton.addEventListener("click", handleNewGame);
