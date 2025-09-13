let num=[1,2,3,4,5];
let  double =num.map((el)=>{
   return el*2;
})
console.log(double);

function tripal(el){
return el*3;
}
console.log(num.map(tripal));

let arrObj =[{
    name:"sagar",
    mark:94
 },
 {
    name:"rima",
    mark:95
 },
 {
    name:"sanjana",
    mark:96
 }]

let cgp= arrObj.map((el)=>{
    console.log(el.name);
    return el.mark/10;
 })
 console.log(cgp);
 