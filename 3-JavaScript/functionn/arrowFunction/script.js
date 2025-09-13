const sum = (a, b) => {
    console.log(a + b);
};
const cube = (n) => {
    return n * n * n;
}
const pow = (a, b) => {
    return a ** b
}
sum(2, 4)
console.log(cube(4));
console.log(pow(2, 3));

const hello = () => {
    console.log("hello i am sagar");
}
hello();

// implicit return 
const mul = (a, b) => (a * b);
console.log(mul(2, 3));
const nam = () => ("hello");
console.log(nam());

//this key word with arrow function
const student = {
    name: "sagar",
    mark: 95,
    prpo: this,
    getName: function () {
        console.log(this);//here this works on calling object so it show the student deteils..
        return this.name;
    },
    getMark: () => {
        console.log(this);//here 'this' works on the parent scope and parent is student object,student object is in global scope so it show winwod deteils..
        return this.mark;
    },
    getInfo: function () {
        setTimeout(() => {
            console.log(this);//Now here parent is function() so it show student deteils..
        }, 2000);
    },
    getInfo2: function () {
        setTimeout(function () {
            console.log(this);// Now here this call by setTimeout() show  it show the window deteils..
        }, 2000);
    },
}

console.log(student.getName());
console.log(student.getMark());
console.log(student.getInfo());
console.log(student.getInfo2());



