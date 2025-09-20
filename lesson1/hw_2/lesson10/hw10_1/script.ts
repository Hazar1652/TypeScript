let form = document.getElementById('mainForm') as HTMLFormElement;
let input = document.getElementById('ageInput') as HTMLInputElement;
let button = document.getElementById('btn') as HTMLButtonElement;
let resultDiv = document.getElementById('resultDiv') as HTMLDivElement;

button.onclick = function (e) {
    e.preventDefault();
    resultDiv.innerHTML = '';

    let age = parseInt(input.value);

    let p = document.createElement('p');
    p.innerText = age >= 18 ? "successfully!" : "unsuccessfully!";
    resultDiv.append(p);
};
