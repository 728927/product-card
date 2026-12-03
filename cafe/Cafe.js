import { Drink, logAction } from './Drink.js';

export class Cafe {
  #totalRevenue = 0;
  #ordersCount = 0;

  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Кафе "${this.name}", адрес: ${this.location}`;
  }

  getTotalRevenue() {
    return this.#totalRevenue;
  }

  getOrdersCount() {
    return this.#ordersCount;
  }

  resetStats() {
    this.#totalRevenue = 0;
    this.#ordersCount = 0;
  }

  orderDrink(drink) {
    if (!(drink instanceof Drink)) {
      throw new Error('В нашем кафе можно заказать только напитки (экземпляры Drink)!');
    }

    this.#totalRevenue += drink.price;
    this.#ordersCount += 1;

    logAction(`=== Новый заказ №${this.#ordersCount} в кафе "${this.name}" ===`);
    logAction(`Заказан -> ${drink.getInfo()}`);
    drink.serve();
  }
}
