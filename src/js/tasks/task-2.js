// Задание 2

// В HTML есть пустой список ul#ingredients.

// В JS есть массив строк.

const ingredients = [
  "Картофель",
  "Грибы",
  "Чеснок",
  "Помидоры",
  "Зелень",
  "Приправы",
];

// Напиши скрипт, который для каждого элемента массива ingredients создаст отдельный li, после чего вставит все li за одну операцию в список ul.ingredients. Для создания DOM-узлов используй document.createElement().

const list = document.querySelector("#ingredients");

for (let i = 0; i < ingredients.length; i++) {
  const item = document.createElement("li"); //<li></li>

  item.textContent = ingredients[i]; // <li>...</li>

  item.classList = "task-two-item";

  list.append(item);
}
