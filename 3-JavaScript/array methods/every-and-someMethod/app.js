//Every method
let arr=[1,3,5];
let newArr=arr.every((el)=>{
  return  el%2==0;
});
console.log(newArr);

//some method
let someArr=arr.some((el)=>{
  return el%2==0;
});
console.log(someArr);

//pratice Q1
let num=[20,30,40,50];
let ans=num.every((el)=>{
  return el%10==0;
});
console.log(ans);


