function countNumberOfVowel(sentence){
    let cnt = 0;
    for(const letter of sentence)
    {
        if(letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u')
        {
            cnt ++;
        }
    }
    return cnt;

}
const sentence = 'Sojib Das';
const result = countNumberOfVowel(sentence);
console.log(result);