let arr=[2,3,4,24,2,2,19,2];
console.log(Math.min(...arr));
console.log(Math.max(...arr));
console.log(..."sagar love rima");

//>spread with array literals

let newArr=[...arr];
console.log(newArr);
newArr.push(12);
console.log(newArr);

let char=[..."sagar love rima"];
console.log(char);

let odd=[1,3,5,7];
let even=[2,4,6,8];
let num=[...odd, ...even];
console.log(num);

//>spread with object literals
const data={
    name:"sagar",
    lover:"rima",
};
let obj1={...data, relation:"inPrivet"};
console.log(obj1);

//>array element covert object using spread
let arr1 =[1,2,3,4,5];
let obj2={...arr1};
console.log(obj2);
let obj3={..."sagar love rima"};
console.log(obj3);




