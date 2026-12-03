import { Drink } from './Drink.js';

export class Lemonade extends Drink {
  constructor(name, size, price, mainFruit, hasIce = true, temperature = 6) {
    super(name, size, price, temperature);
    this.mainFruit = mainFruit; // основной вкус
    this.hasIce = hasIce;       // наличие льда
  }

  getInfo() {
    const iceText = this.hasIce ? 'со льдом' : 'без льда';
    return `${super.getInfo()} | Вкус: ${this.mainFruit} (${iceText})`;
  }
}
