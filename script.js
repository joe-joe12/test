const helloButton = document.querySelector('#helloButton');
const message = document.querySelector('#message');
const countButton = document.querySelector('#countButton');
const countElement = document.querySelector('#count');
const themeButton = document.querySelector('#themeButton');

let count = 0;

helloButton.addEventListener('click', () => {
  message.textContent = '你好！歡迎來到我的網站。';
});

countButton.addEventListener('click', () => {
  count += 1;
  countElement.textContent = count;
});

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  const isDarkMode = document.body.classList.contains('dark');
  themeButton.textContent = isDarkMode ? '切換淺色模式' : '切換深色模式';
});
