var compress = function (chars) {
let i=0;
let pointer=0;
while(i<chars.length){
    
    let curr=chars[i];
    let counter=0;
    while(curr===chars[i]){
        counter++;
        i++;
    }
    chars[pointer]=curr;
    // console.log('--------------------');
    // console.log("CHARS DATA IS ", chars);
    
    
    pointer++;    
    if(counter>1){
        let stringCount = String(counter);
        for(let j=0;j<stringCount.length;j++){
            chars[pointer]=stringCount[j];
            pointer++
        }
    }
    
}

return pointer;
}

console.log(compress(["a","a","b","b","c","c","c"]));
console.log(
  compress(["a", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b"]),
);

