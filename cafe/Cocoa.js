import { Drink } from './Drink.js';

export class Cocoa extends Drink {
  constructor(name, size, price, chocolateType, hasMarshmallows = true, temperature = 70) {
    super(name, size, price, temperature);
    this.chocolateType = chocolateType;     // вид шоколада
    this.hasMarshmallows = hasMarshmallows; // маршмеллоу сверху
  }

  getInfo() {
    const topping = this.hasMarshmallows ? 'с маршмеллоу' : 'без маршмеллоу';
    return `${super.getInfo()} | Шоколад: ${this.chocolateType}, ${topping}`;
  }
}
