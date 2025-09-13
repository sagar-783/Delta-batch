let btn = document.querySelector("button");
btn.addEventListener("click",function(){
    console.log(this);
    console.dir(this);
    console.dir(this.innerText);
    this.style.backgroundColor="green";
    this.style.color="white";
});
btn.addEventListener("click",()=>{
    console.log(this);   // it print window object
    console.dir(this);
    console.dir(this.innerText);
});

let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let p = document.querySelector("p");

function changeColor(){
    console.log(this.innerText);
     this.style.backgroundColor="green";
    this.style.color="white";
};

h1.addEventListener("click",changeColor);
h3.addEventListener("click",changeColor);
p.addEventListener("click",changeColor);