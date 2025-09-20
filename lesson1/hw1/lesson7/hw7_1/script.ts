//@ts-ignore
Array.prototype.myForEach = function (callback: any) {
    for (let i = 0; i < this.length; i++) {
        callback(this[i], i, this);
    }
};
//@ts-ignore
Array.prototype.ownFilter = function (callback: any) {
    let result = [];
    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
};


let numbers: number[] = [1, 2, 3, 4, 5, 6];
//@ts-ignore
let evenNumbers = numbers.ownFilter(num => num % 2 === 0);

console.log(evenNumbers);

let arr = [10, 20, 30];
//@ts-ignore
arr.myForEach((element:number, index:number, array:number) => {
    console.log(`Елемент: ${element}, індекс: ${index}, масив: ${array}`);
});