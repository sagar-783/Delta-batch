//>Destructuring with Array
let arr=["sagar","rima","mamali","didi","dovina"];
let [lover,loves,...other]=arr;
console.log(lover);
console.log(loves);
console.log(other);

//>Destructuring with object
const student={
    name:"sagar",
    age:24,
    love:"rima",
    sub:["html","css","javascript","node.js"],
    username:"sagar@131",
    password:"abcd",
};
let {username,password}=student;
console.log(username);
console.log(password);

let {user,pass}=student;
console.log(user);
console.log(pass);

let{username:use,password:pss}=student;
console.log(use);
console.log(pss);
// console.log(username);//error
// console.log(password);//error

let {name,age,city="bbsr"}=student;
console.log(city);






