//Manipulating element using property and method
//>Text base Or Content base

let para=document.querySelector("p");
console.log(para.innerHTML);
console.log(para.innerText);
console.log(para.textContent);

para.innerText="hey i am <b>sagar</b> now i am your new spider man";//it doesnot pringt bold...
para.innerHTML="hey i am <b>sagar</b> now i am your new spider man";//it print bold...

//>By Attribute
let img = document.querySelector("img");
console.log(img);
console.log(img.getAttribute('id'));
img.setAttribute("id","spiderMan");
console.log(img.getAttribute('id'));
// img.setAttribute("src",".//Acsset/img1.jpg")


//>Manipulate style property
let heading=document.querySelector("h1");
console.dir(heading.style);
// heading.style.color="yellow";
// heading.style.backgroundColor="black";

let links=document.querySelectorAll(".box a");

for(let i=0; i<links.length;i++){
    links[i].style.color="green";
};
for(link of links){
   link.style.color="purple";
}

//>Manipulating using classList
console.log(img.classList);
console.log(heading.classList);
heading.classList.add("abc") // to add new class
heading.classList.add("green");
heading.classList.add("text"); //we can add multiple cls
console.log(heading.classList);

heading.classList.remove("green");
console.log(heading.classList);

console.log(heading.classList.contains("green"));  //class present or not 
console.log(heading.classList.contains("text"));   // if present retun true bt ifnot return flase

heading.classList.toggle("green");
console.log(heading.classList.toggle("abc"));
let box=document.querySelector(".box");
box.classList.add("yellow");




