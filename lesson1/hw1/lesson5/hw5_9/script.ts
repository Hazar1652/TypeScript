let arrayMinValue = (numbers: number[]): number => {
    let min = numbers[0]!;
    for (const number of numbers) {
        if (number < min) {
            min = number;
        }
    }
    return min;
}

console.log(arrayMinValue([11, 22, 33, 5]));
