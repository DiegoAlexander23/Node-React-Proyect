let num=4

function primo(parametro){
    if(num<=1){
        console.log("El 0 y 1 no cuentan")
    }
    for (let i = 2; i < Math.sqrt(parametro); i++) {
        if(n % i==0){
            return "No es primo"
        }
    }
    return "Es primo"
}
console.log(primo(num) )