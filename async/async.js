const STORAGE_KEY = 'saved_users';
const DATA_URL = './users.json';

const usersListEl = document.getElementById('users-list');
const statusEl = document.getElementById('status-message');
const getAllBtn = document.getElementById('get-all-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');

// Храним общее количество пользователей из JSON, чтобы знать, все ли карточки сейчас на экране
let totalUsersInDb = 0;

// --- 1. Вспомогательные функции для статуса и LocalStorage ---

function showStatus(text, type = 'loading') {
  statusEl.textContent = text;
  statusEl.className = `status-message status-message--show status-message--${type}`;
}

function hideStatus() {
  statusEl.className = 'status-message';
  statusEl.textContent = '';
}

function getUsersFromStorage() {
  const rawData = localStorage.getItem(STORAGE_KEY);
  return rawData ? JSON.parse(rawData) : null;
}

function saveUsersToStorage(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// --- 2. Функция загрузки данных из JSON с симуляцией задержки (setTimeout) ---

function fetchUsersWithDelay() {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch(DATA_URL);

        // Если файл не найден (404) или другая ошибка сервера — выбрасываем new Error
        if (!response.ok) {
          throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.users)) {
          throw new Error('Некорректный формат данных в JSON');
        }

        totalUsersInDb = data.users.length;
        resolve(data.users);
      } catch (error) {
        reject(error);
      }
    }, 1500); // Задержка 1.5 секунды для наглядности надписи "Данные загружаются"
  });
}

// --- 3. Отрисовка карточек пользователей на странице ---

function renderUsers(users) {
  usersListEl.innerHTML = '';

  if (users.length === 0) {
    showStatus('Список пользователей пуст. Нажмите «Получить все карточки».', 'info');
    return;
  }

  users.forEach((user) => {
    const card = document.createElement('article');
    card.className = 'user-card';

        card.innerHTML = `
      <div>
        <h3 class="user-card__title">${user.name} ${user.surname}</h3>
        <p class="user-card__info">
          <strong>ID:</strong> ${user.id}<br>
          <strong>Возраст:</strong> ${user.age}<br>
          <strong>Email:</strong> ${user.email}<br>
          <strong>Профессия:</strong> ${user.work || 'Не указана'}<br>
          <strong>Город:</strong> ${user.city || 'Не указан'}<br>
          <strong>Страна:</strong> ${user.country || 'Не указана'}
        </p>
      </div>
      <button class="user-card__delete-btn" type="button">Удалить карточку</button>
    `;


    // Удаление конкретной карточки через метод .filter()
    card.querySelector('.user-card__delete-btn').addEventListener('click', () => {
      deleteUserById(user.id);
    });

    usersListEl.append(card);
  });
}

// --- 4. Действия пользователя (удалить одну, удалить все, получить все) ---

function deleteUserById(id) {
  const currentUsers = getUsersFromStorage() || [];
  const updatedUsers = currentUsers.filter((user) => user.id !== id);

  saveUsersToStorage(updatedUsers);
  hideStatus();
  renderUsers(updatedUsers);
}

deleteAllBtn.addEventListener('click', () => {
  const currentUsers = getUsersFromStorage() || [];

  if (currentUsers.length === 0) {
    showStatus('Все карточки уже удалены!', 'info');
    return;
  }

  saveUsersToStorage([]);
  usersListEl.innerHTML = '';
  showStatus('Все карточки удалены. Нажмите «Получить все карточки», чтобы загрузить их снова.', 'info');
});

getAllBtn.addEventListener('click', async () => {
  const currentUsers = getUsersFromStorage() || [];

  // Проверяем, отображены ли уже все пользователи на экране
  if (totalUsersInDb > 0 && currentUsers.length === totalUsersInDb) {
    showStatus('На экране уже отображены все пользователи!', 'info');
    return;
  }

  // Если загружаем заново (например, после удаления части или всех карточек)
  usersListEl.innerHTML = '';
  showStatus('Данные загружаются...', 'loading');

  try {
    const users = await fetchUsersWithDelay();
    saveUsersToStorage(users);
    hideStatus();
    renderUsers(users);
  } catch (error) {
    console.error(error);
    showStatus('Ошибка при загрузке данных', 'error');
  }
});

// --- 5. Инициализация при открытии/перезагрузке страницы ---

async function initApp() {
  const savedUsers = getUsersFromStorage();

  // Если в localStorage уже есть ключ 'saved_users' (даже если там пустой массив после удаления) — запрос не делаем!
  if (savedUsers !== null) {
    // Фоново узнаём общее число пользователей в БД, чтобы корректно работала проверка кнопки "Получить все"
    try {
      const response = await fetch(DATA_URL);
      if (response.ok) {
        const data = await response.json();
        totalUsersInDb = data.users.length;
      }
    } catch (e) {
      // Игнорируем фоновую проверку, так как основные данные берём из localStorage
    }

    renderUsers(savedUsers);
    return;
  }

  // Если данных в localStorage ещё не было — показываем сообщение и делаем запрос
  showStatus('Данные загружаются...', 'loading');

  try {
    const users = await fetchUsersWithDelay();
    saveUsersToStorage(users);
    hideStatus();
    renderUsers(users);
  } catch (error) {
    console.error(error);
    showStatus('Ошибка при загрузке данных', 'error');
  }
}

initApp();
