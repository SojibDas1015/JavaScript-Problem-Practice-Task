function howManyTimes(numbers, find){
    let cnt = 0;
    for(const number of numbers)
    {
        if(number === find)
        {
            cnt ++;
        }
    }
    return cnt;
}
const numbers = [5,6,11,12,98, 5];
const find = 25;
const result = howManyTimes(numbers, find);
console.log(result);