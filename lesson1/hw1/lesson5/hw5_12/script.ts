type Curren = {
    currency: string;
    value: number;
};

let exchange = (
    sumUAH: number,
    currencyValues: Curren[],
    exchangeCurrency: string
): number | null => {
    for (const course of currencyValues) {
        if (course.currency === exchangeCurrency) {
            let price:number = sumUAH / course.value;
            document.write(`<p>Currency: ${exchangeCurrency}, Value: ${price}</p>`);
            return price;
        }
    }
    document.write(`<p>Currency ${exchangeCurrency} not found.</p>`);
    return null;
};

let currencies: Curren[] = [
    { currency: 'USD', value: 25 },
    { currency: 'EUR', value: 42 }
];

exchange(105200, currencies, 'USD');
