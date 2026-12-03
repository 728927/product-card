import { Drink } from './Drink.js';

export class Coffee extends Drink {
  constructor(name, size, price, beanType, milkType = 'без молока', temperature = 75) {
    super(name, size, price, temperature);
    this.beanType = beanType;
    this.milkType = milkType;
  }

  getInfo() {
    return `${super.getInfo()} | Зёрна: ${this.beanType}, молоко: ${this.milkType}`;
  }
}
