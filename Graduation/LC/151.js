var reverseWords=(s)=>{
let a=s.trim();
let arr=a.split(" ");

let b=[];
// console.log(arr);

for(let j=arr.length-1;j>=0;j--){
   if(arr[j]!==''){
     b.push(arr[j]);
   }
}
return b.join(' ');
}
console.log(reverseWords("the sky is blue"));
console.log(reverseWords("  hello world  "));
console.log(reverseWords("a good   example"));



