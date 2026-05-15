let cal="*"
let num=7

for (let i = 0; i < 13; i++) {
switch(cal){
    case "+":
            console.log(`${num} + ${i} = ${num + i}`)
        break;
    case "-":
            console.log(`${num} - ${i} = ${num - i}`)
        break;
    case "*":
            console.log(`${num} * ${i} = ${num * i}`)
        break;
    case "/":
            console.log(`${num} / ${i} = ${num / i}`)
        break;
    }
    switch(num){
        case 0:
            console.log("El numero es cero")
        }
    }