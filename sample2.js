const input = document.getElementById('textInput');
const lastKey = document.getElementById('lastKey');
const allKeys = document.getElementById('allKeys');

input.addEventListener('keydown', (event) => {
    lastKey.textContent = event.key;
    allKeys.textContent += event.key + ' ';
});