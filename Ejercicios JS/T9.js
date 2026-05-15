let array=[1,2,3,4,5,1,2,6,7,8,6]
for (let i = 0; i < array.length; i++) {
    for (let j = i+1; j < array.length; j++) {
        if(array[i]===array[j]){
        array.splice(j, 1)
    }
}}
console.log(array)