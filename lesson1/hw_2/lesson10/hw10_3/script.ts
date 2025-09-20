type Item = {
    id: number;
    value: string;
};

let arr: Item[] = [];
for (let i:number = 1; i <= 100; i++) {
    arr.push({ id: i, value: `Об'єкт №${i}` });
}

let output = document.getElementById('output') as HTMLDivElement;
let page: number = 0;
const pageSize: number = 10;

function render() {
    output.innerHTML = '';

    let start:number = page * pageSize;
    let end:number = Math.min(start + pageSize, arr.length);
    for (let i:number = start; i < end; i++) {
        let p: HTMLParagraphElement = document.createElement('p');
        p.innerText = arr[i]!.value;
        output.appendChild(p);
    }
}

document.getElementById('next')!.onclick = () => {
    if ((page + 1) * pageSize < arr.length) {
        page++;
        render();
    }
};

document.getElementById('prev')!.onclick = () => {
    if (page > 0) {
        page--;
        render();
    }
};

render();
