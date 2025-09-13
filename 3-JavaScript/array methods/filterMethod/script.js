let num = [1, 2, 3, 4, 43, 22, 41, 41, 445, 421, 422, 154];
let even = num.filter((el) => {
    return el % 2 == 0;
});
console.log(even);

function odd(el) {
    return el % 2 != 0;
}
let oddd = num.filter(odd);
console.log(oddd);

let five = num.filter(function (el) {
    return el < 5;
});

console.log(five);

