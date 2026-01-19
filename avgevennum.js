function agvEven(numbers){
    let even = 0;
    let cnt = 0;
    for(const number of numbers)
    {
        if(number % 2 === 0)
        {
            even =  even + number;
            cnt++;
        }
    }
    const avrage =  even / cnt;
    return avrage;

}
const numbers = [1, 23, 22, 45, 33, 26, 30];
const avrageNum = agvEven(numbers);
console.log(avrageNum);