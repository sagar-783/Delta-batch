//Navigation
//>to parentElement
let h4= document.querySelector("h4");
console.log(h4.parentElement);


//>to children element
let box = document. querySelector(".box");
console.log(box.children);
console.log(box.childElementCount);//to show how many no of child

//>sibling

let ul = document.querySelector(".box ul");
console.log(ul.children);
console.dir(ul.children[0]);
console.dir(ul.children[1]);
console.dir(ul.children[2]);

console.dir(ul.children[1].nextElementSibling); //for next sibling element
console.dir(ul.children[1].previousElementSibling); // for previous sibling element

let img= document.querySelector("img");
img.previousElementSibling.style.color="red"; // for manipulate the element...




