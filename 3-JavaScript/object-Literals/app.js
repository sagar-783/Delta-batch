const student ={
    name:"sagar",
    age:23,
    mark:[79,50,75]
};
console.log(student);

//pratice
const post={
  userName:"smp_stavegate",
  content:"This is my 1st post",
  like:4000,
  repost:40,
  tags:["@sagar","@rima"],
};
console.log(post);
console.log(post["like"]);
console.log(post.content);
console.log(post.tags[1]);
let pop="tags";
console.log(post[pop]);

//Automatically coverts to string
const obj ={
    1:"A",
    2:"b",
    true:"c",
    undefined:"d",
};  

//Add Update Delete key

const std ={
    name:"rima",
    age:23,
    city:"Daspala",
    mark:85
};
console.log(std);
std.name="sagar"
console.log(std);
std.gender="male";
console.log(std);
delete std.city;
console.log(std);

//Object of Object
const studentInfo={
    sagar:{
        mark:79,
        gread:"A"
    },
    rima:{
        mark:82,
        gread:"E"
    },
    sanjana:{
        mark:85,
        gread:"O"
    }
};
console.log(studentInfo.sagar);
studentInfo.rima.city="nygh";
console.log(studentInfo.rima);

//Array of Object
const classInfo =[
    {
        name:"sagar",
        age:23,
        sec:"a"
    },
    {
        name:"rima",
        age:24,
        sec:"b" 
    }
];
console.log(classInfo);
console.log(classInfo[0].name);

//Math Objecct
console.log(Math);
//Generate Random Integer
let num=Math.random();
console.log(num);
num=num*10;
console.log(num);
num=Math.floor(num);
console.log(num);
let random = Math.floor(Math.random()*5+1);
console.log(random);

//Pratices Question
let car ={
    name:"maruti",
    model:"v436",
    color:"red"
};
console.log(car.name);

let person = {
    name:"sagar",
    age:23,
    city:"bbsr",
};
person.city="NewYork";
person.country=" United States";
console.log(person);
console.log(person.country);
console.log(person.city);

const dice = Math.floor(Math.random()*6+1);
let guess = prompt("enter your guess");
while(true){
    if(guess=="quit"){
        console.log("userr quit");
        break;
    }
    if(guess==dice){
        console.log("congratulation!! your guess is right :",dice);
        break;
    }else{
        guess=prompt("sorry! wrong guess try again..");
    }
};














