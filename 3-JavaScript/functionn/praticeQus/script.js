let squr = (n)=>{
   return n*n;
}
console.log(squr(3));

//Q-2
function getHello(n){
    for(let i=0;i<=n;i++){
        setTimeout(()=>{
            console.log("hello");
        },2000)
    }
}
getHello(5);

let id = setInterval(()=>{
    console.log("hello");
},2000);
setTimeout(()=>{
    clearInterval(id);
    console.log("clear interval is ran");
},10000)

//Q-3

let arrayAverage = (arr)=>{
  let total=0;
  for(Number of arr){
    total= total+Number;
  }
  return total/arr.length;
}
let arr=[1,2,3,4,5,6,7];
console.log(arrayAverage(arr));

//Q-4
let Even = (n)=>{
     if(n%2==0){
        console.log(`${n} is a even number`);
     }else{
        console.log(`${n} is not a even number`);
     }
}
console.log(Even(6));
let n=6
let isEven =(n)=>(n%2==0);
console.log(isEven(7));


