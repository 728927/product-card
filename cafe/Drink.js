export function logAction(message, isDone = false) {
  console.log(message);

  const logList = document.getElementById('log-list');
  if (logList) {
    const li = document.createElement('li');
    li.className = isDone ? 'log-item log-item--done' : 'log-item';
    li.textContent = message;
    logList.prepend(li);
  }
}

export class Drink {
  #temperature;

  constructor(name, size, price, temperature = 20) {
    if (new.target === Drink) {
      throw new Error('Нельзя создать экземпляр абстрактного класса Drink');
    }

    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    if (typeof newTemperature !== 'number') {
      throw new Error('Температура должна быть числом');
    }
    this.#temperature = newTemperature;
  }

  getInfo() {
    return `Напиток: ${this.name} (${this.size}), цена: ${this.price}₽, температура: ${this.#temperature}°C`;
  }

  #prepare() {
    logAction(`[Кухня] Готовим "${this.name}"...`);
    logAction(`[Кухня] Доводим напиток до рабочей температуры: ${this.#temperature}°C.`);
  }

  serve() {
    this.#prepare();

    if (this.#temperature > 40) {
      this.setTemperature(this.#temperature - 3);
      logAction(`[Зал] Пока несли, горячий напиток слегка остыл до ${this.#temperature}°C.`);
    } else if (this.#temperature < 15) {
      this.setTemperature(this.#temperature + 2);
      logAction(`[Зал] Пока несли, холодный напиток стал ${this.#temperature}°C.`);
    }

    logAction(`[Готово] Напиток "${this.name}" подан гостю!`, true);
  }
}





