let rebuilt = (arr:any,i1:number,i2:number):number[]=>{
    let temp:number | undefined = arr[i1];
    arr[i1] = arr[i2];
    arr[i2] = temp;
    return arr;
}
console.log(rebuilt([1,2,3,4], 0, 1));
