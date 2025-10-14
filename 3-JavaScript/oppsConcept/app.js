let arr = [1, 2, 3];
let arr2 = [1, 2, 3];

arr.sayHello = () => { 
    console.log("hello ! i am arr");
    
};
arr2.sayHello = () => { 
    console.log("hello ! i am arr");
    
};

//Factory fuction 

// function PersonMaker(name,age){
//        const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`hey i am ${this.name}`);
//         }
//        };
//      return person;
// }

// let p1=PersonMaker("sagar",23);
// console.log(p1);


//Constructors

// function Person(name,age){
//     this.name=name;
//     this.age=age;
//     console.log(this);
// }

// Person.prototype.talk=function(){
//     console.log(`hi i am ${this.name}`);
    
// }

// let p1 =new Person("sagar",24);

//Using class

class Person{
    constructor(name,age){
        this.name=name;
        this.age= age;
    }
    talk(){
        console.log(`hi i am ${this.name}`);
    }
}

let p1 =new Person("sagar",24);



//inheritance

class All{
    constructor(name,age){
         this.name=name;
        this.age= age;
    }
    talk(){
        console.log(`hi i am ${this.name}`);
    }
}

class Student extends All{
   constructor(name,age,mark){
    super(name,age);
    this.mark=mark;
   }
}
class Teacher extends All{
   constructor(name,age,sub){
    super(name,age);
    this.sub=sub;
   }
}