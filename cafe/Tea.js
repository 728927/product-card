import { Drink } from './Drink.js';

export class Tea extends Drink {
  constructor(name, size, price, teaType, additive = 'без добавок', temperature = 85) {
    super(name, size, price, temperature);
    this.teaType = teaType;   // вид чая
    this.additive = additive; // добавка
  }

  getInfo() {
    return `${super.getInfo()} | Вид чая: ${this.teaType}, добавка: ${this.additive}`;
  }
}
