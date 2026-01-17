const btn = document.querySelector('#btn');
const output = document.querySelector('#output');

btn.addEventListener('click', () => {
  const now = new Date().toLocaleString();
  output.textContent = `Clicked at ${now}`;
});
