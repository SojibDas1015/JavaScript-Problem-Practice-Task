function logestWord(sentence){
    const word = sentence.split(' ');
    let max = word[0].length;
    let wordF = '';
    for(let i = 0; i<word.length; i++)
    {
        if(max < word[i].length)
        {
            max = word[i].length;
            wordF = word[i];
        }
    }
    return wordF;
    
}
const sentence = 'I am learning Programming to become a programmer';
const result = logestWord(sentence);
console.log(result);