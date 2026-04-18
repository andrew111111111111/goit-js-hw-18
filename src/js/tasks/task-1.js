// Завдання 1

// В HTML є список категорій ul#categories.

// Напиши скрипт, який виконає наступні операції.

// Порахує і виведе в консоль кількість категорій в ul#categories, тобто елементів li.item. Вийде 'У списку 3 категорії.'.

// Для кожного елемента li.item в списку ul#categories, знайде і виведе в консоль текст заголовка елемента (тега h2) і кількість елементів в категорії (всіх вкладених в нього елементів li).

// Наприклад, для першої категорії вийде:

// Категорія: Тварини
// Кількість елементів: 4

const list = document.querySelectorAll("ul");
const h2 = document.querySelectorAll("h2");
for (let i = 0; i < list.length; i++) {
  const items = list[i].querySelectorAll("li");
  const h2Text = h2[i].textContent;
  console.log(`Категорія ${h2Text} Кількість елементів ${items.length}`);
}
