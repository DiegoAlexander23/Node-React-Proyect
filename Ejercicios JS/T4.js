let num="hola";
let text=num.toString();
let num1="";
for(let i=text.length - 1;i >= 0;i--){
    num1+=text[i]
}
if(num==num1){
    console.log("Es polimorfo")
}else{
    console.log("No es polimorfo")
}
console.log(num1)