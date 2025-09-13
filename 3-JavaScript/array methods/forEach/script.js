let arr = [1,2,3,4,5];
function print(el){
    console.log(el);
}
 arr.forEach(print)
 arr.forEach((el) => {
    console.log(el);
 });

 let arrObj =[{
    name:"sagar",
    age:23
 },
 {
    name:"rima",
    age:22
 },
 {
    name:"sanjana",
    age:21
 }]

 function student(deteils) {
    console.log(deteils);  
    console.log(deteils.name);  
 }
 arrObj.forEach(student);

 arrObj.forEach((std)=>{
  console.log(std.age);
 })