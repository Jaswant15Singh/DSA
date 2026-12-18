var rotateString = function (s, goal) {
    let newStr=s.concat(s);
    console.log(newStr);
    
    if(s.length===goal.length && newStr.includes(goal)){
        return true
    }
    return false
};
console.log(rotateString("abcde", "cdeab"));
