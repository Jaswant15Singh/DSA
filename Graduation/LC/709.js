var toLowerCase = function(s) {
let newStr='';
for(let i=0;i<s.length;i++){
    let chars=s[i].charCodeAt();    
    if(chars>=65 && chars<=90){
        let newChar=String.fromCharCode(chars + 32);
        newStr+=newChar
    }
    else{
        newStr+=s[i]
    }
    
}
return newStr
}
console.log(toLowerCase('AMAN'));
console.log(toLowerCase("yashwant"));
console.log(toLowerCase("AbHiShEk"));
console.log(toLowerCase("JasWaN"));




