import './homework-10.js';
import './homework-12.js';
import { Modal } from './Modal.js';
import { Form } from './Form.js';


// --- 1. Форма подписки в футере (через класс Form) ---
const subscribeForm = new Form('subscribe-form');

subscribeForm.form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!subscribeForm.isValid()) {
    subscribeForm.form.reportValidity();
    return;
  }

  const values = subscribeForm.getValues();
  values.email = values.email.trim();

  console.log(values);
  subscribeForm.reset();
});



// --- 2. Модальное окно и форма регистрации (через классы Modal и Form) ---
let user = null;

const registerModal = new Modal('register-modal');
const registerForm = new Form('register-form');
const openModalBtn = document.querySelector('.register-open-btn');


openModalBtn.addEventListener('click', () => {
  registerModal.open();
});


registerForm.form.addEventListener('submit', (event) => {
  event.preventDefault();

  const passwordInput = registerForm.form.elements.password;
  const repeatPasswordInput = registerForm.form.elements.repeatPassword;

  repeatPasswordInput.setCustomValidity('');

  if (passwordInput.value !== repeatPasswordInput.value) {
    repeatPasswordInput.setCustomValidity('Пароли не совпадают'); 
  }

  if (!registerForm.isValid()) {
    registerForm.form.reportValidity();
    alert('Регистрация отклонена! Проверьте правильность заполнения всех полей и совпадение паролей');
    return;
  }

  const userData = registerForm.getValues();
  delete userData.repeatPassword;

  userData.createdOn = new Date();
  user = userData;

  console.log(user);

  registerForm.reset();
  registerModal.close();

});






