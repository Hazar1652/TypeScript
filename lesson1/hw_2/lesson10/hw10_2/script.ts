let text = document.getElementById('text') as HTMLElement;

let currentNumber: number = +(localStorage.getItem('number') || '100');
let lastUpdate: number = +(localStorage.getItem('lastUpdate') || '0');
let now = Date.now();

if (now - lastUpdate >= 1000) {
    currentNumber += 10;
    localStorage.setItem('number', String(currentNumber));
    localStorage.setItem('lastUpdate', String(now));
}

text.innerText = String(currentNumber);
