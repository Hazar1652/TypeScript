let text = (a:string, count:number) => {
    document.write(`<ul>`);
    for (let i:number = 0; i < count; i++) {
        document.write(`<li>${a}</li>`);
    }
    document.write(`</ul>`);
};

text('some text', 10);
