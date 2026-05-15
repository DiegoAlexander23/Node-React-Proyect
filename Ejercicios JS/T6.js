function MCD(n1, n2){
    while (n2!==0) {
        let temporal = n2
        n2 = n1 % n2
        n1=temporal
    }
    return n1
}
console.log(MCD(30, 40))