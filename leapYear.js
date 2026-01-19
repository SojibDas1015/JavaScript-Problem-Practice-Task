function leapYear(year){
    if(year % 4 === 0 && year % 100 !== 0){
        return true;
    }
    else
    {
        return false;
    }
}
const Isleapyear = leapYear(2024);
console.log(Isleapyear);