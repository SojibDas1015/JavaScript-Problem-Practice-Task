function celsiusToFahrenheit(celsius){
    const fahrenheit = (celsius * (9/5)+32);
    return fahrenheit;
}
const result = celsiusToFahrenheit(9);
console.log(result);