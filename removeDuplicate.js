function uniqArray(ar){
    const uniq = [];
    for(const item of ar)
    {
        if(uniq.includes(item) === false)
        {
            uniq.push(item);
        }
    }
    console.log(uniq);
}
const ar = [1, 2, 3, 1, 4, 3, 5, 4, 10];
const uniq = uniqArray(ar);
console.log(uniq);