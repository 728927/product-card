import { Cafe } from './cafe/Cafe.js';
import { Coffee } from './cafe/Coffee.js';
import { Tea } from './cafe/Tea.js';
import { Lemonade } from './cafe/Lemonade.js';
import { Cocoa } from './cafe/Cocoa.js';

const myCafe = new Cafe('Уютный Бариста', 'г. Бишкек, ул. Московская, 15');

console.log(myCafe.getInfo());
document.getElementById('cafe-name').textContent = myCafe.name;
document.getElementById('cafe-info').textContent = myCafe.getInfo();

// Функция обновления счётчиков на экране
function updateStatsUI() {
  document.getElementById('total-revenue').textContent = myCafe.getTotalRevenue();
  document.getElementById('orders-count').textContent = myCafe.getOrdersCount();
}

const menuItems = [
  () => new Coffee('Латте', '400', 320, 'Эфиопия Арабика', 'миндальное', 78),
  () => new Tea('Эрл Грей', '300', 210, 'Чёрный', 'бергамот и лимон', 88),
  () => new Lemonade('Клубничный мохито', '400', 350, 'Клубника-лайм', true, 5),
  () => new Cocoa('Горячий шоколад', '300', 290, 'Тёмный 70%', true, 72)
];

const menuList = document.getElementById('menu-list');

menuItems.forEach((createDrink) => {
  const sampleDrink = createDrink();

  const card = document.createElement('article');
  card.className = 'drink-card';
  card.innerHTML = `
    <div>
      <h3 class="drink-card__title">${sampleDrink.name} (${sampleDrink.size})</h3>
      <p class="drink-card__meta">${sampleDrink.getInfo()}</p>
    </div>
    <div>
      <p class="drink-card__price">${sampleDrink.price} ₽</p>
      <button class="drink-card__btn" type="button">Заказать</button>
    </div>
  `;

  card.querySelector('.drink-card__btn').addEventListener('click', () => {
    const freshDrink = createDrink();
    myCafe.orderDrink(freshDrink);
    updateStatsUI(); // Обновляем сумму и количество заказов на экране
  });

  menuList.append(card);
});

// Очистка журнала и сброс счётчиков
document.getElementById('clear-logs').addEventListener('click', () => {
  document.getElementById('log-list').innerHTML = '';
  myCafe.resetStats();
  updateStatsUI();
});
