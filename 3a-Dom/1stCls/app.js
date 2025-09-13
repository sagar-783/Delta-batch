//Q1
let para = document.createElement("p");
para.innerHTML="hey i am red";
// para.style.color="red";
let body = document.querySelector("body")
body.insertAdjacentElement("afterbegin",para);
para.classList.add("red")

//Q2
let heading= document.createElement("h3");
heading.innerHTML="hey i am bule h3";
document.querySelector("body").append(heading);
// heading.style.color="blue";
heading.classList.add("blue");

//Q3
let div=document.createElement("div");
body.prepend(div);
div.classList.add("divCls")
let h1=document.createElement("h1");
h1.innerText="i'm in div";
div.insertAdjacentElement("afterbegin",h1);
let p1=document.createElement("p");
p1.innerHTML="me too";
div.insertAdjacentElement("beforeend",p1);

//Assing >Q4
let btn = document.createElement("button");
let input= document.createElement("input");
btn.innerText="click me";
body.append(input);
body.append(btn);

//>Q5
input.setAttribute("placeholder","username");
btn.setAttribute("id","btn");
console.dir(btn.getAttribute("id"));

//>Q6
let btn2=document.querySelector("#btn");
btn2.classList.add("btn");

//>Q7

let h10= document.createElement("h1");
h10.innerHTML="Dom pratice";
// h10.innerHTML="<u> dom pratice</u>";
body.append(h10);
h10.classList.add("h1")

//>Q8
let para2=document.createElement("p");
para2.innerHTML="Appna college <b> Delta</b> pratice";
body.append(para2);