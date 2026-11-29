// --- Задание №4: Форма подписки в футере ---
const subscribeForm = document.querySelector('.subscribe-form');
const subscribeInput = subscribeForm.querySelector('.subscribe-form__input');

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!subscribeInput.checkValidity()) {
    subscribeInput.reportValidity();
    return;
  }

  const emailValue = subscribeInput.value.trim();
  console.log({ email: emailValue });

  subscribeForm.reset();
});

// --- Задания №5–6: Модальное окно и форма регистрации ---
let user = null;

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const openModalBtn = document.querySelector('.register-open-btn');
const closeModalBtn = document.querySelector('.modal__close');
const registerForm = document.querySelector('.register-form');

function openModal() {
  overlay.classList.add('overlay--active');
  modal.classList.add('modal-showed');
}

function closeModal() {
  overlay.classList.remove('overlay--active');
  modal.classList.remove('modal-showed');
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

overlay.addEventListener('click', (event) => {
  if (event.target === overlay) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('modal-showed')) {
    closeModal();
  }
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const passwordInput = registerForm.elements.password;
  const repeatPasswordInput = registerForm.elements.repeatPassword;

  repeatPasswordInput.setCustomValidity('');

  if (passwordInput.value !== repeatPasswordInput.value) {
    repeatPasswordInput.setCustomValidity('Пароли не совпадают');
  }

  if (!registerForm.checkValidity()) {
    registerForm.reportValidity();
    alert('Регистрация отклонена! Проверьте правильность заполнения всех полей и совпадение паролей');
    return;
  }

  const formData = new FormData(registerForm);
  const userData = Object.fromEntries(formData.entries());
  delete userData.repeatPassword;

  userData.createdOn = new Date();
  user = userData;

  console.log(user);

  registerForm.reset();
  closeModal();
});



