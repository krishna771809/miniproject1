
let count = 0;

const counterValue = document.getElementById('counter-value');
const statusValue = document.getElementById('status');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');


function updateDisplay() {
    counterValue.textContent = count;
    if (count % 2 === 0) {
        statusValue.textContent = "Even";
    } else {
        statusValue.textContent = "Odd";
    }
}
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});
decrementBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});
