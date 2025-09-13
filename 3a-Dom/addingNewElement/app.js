//adding newElement
//>Creating new element

let newP= document.createElement("p");
console.dir(newP);
newP.innerText="hey i am sagar";
console.dir(newP); 
let btn=document.createElement("button");
btn.innerHTML="click me";
let btn2=document.createElement("button");
btn2.innerHTML="marrige";

//>appendchild()
let body = document.querySelector("body")
body.appendChild(newP);  //it show last of the body before the script tag

let box= document.querySelector(".box");
box.appendChild(newP);  //new para move to last of box from the body

//>append()
newP.append(" i love rima"); //text or string will add last of the paragraph..
box.append(btn); // button add last of the box
newP.append(btn2);//button add between the paragraph..
newP.append("after the job");

//>prepend
let newPara = document.createElement("p");
newPara.innerText="hey this is a new para for prepend";
let middleBtn=document.createElement("button");
middleBtn.innerHTML="click me ";
newPara.append(middleBtn)
box.prepend(newPara); //add string of the box..
newPara.append("dshvg");


//>insertAdjacentElement()
let btn3=document.createElement("button");
btn3.innerHTML="brfore begin ";
let btn4=document.createElement("button");
btn4.innerHTML="after begin ";
let btn5=document.createElement("button");
btn5.innerHTML="brfore end ";
let btn6=document.createElement("button");
btn6.innerHTML="after end ";

newPara.insertAdjacentElement("beforebegin",btn3);
newPara.insertAdjacentElement("afterbegin",btn4);
newPara.insertAdjacentElement("beforeend",btn5);
newPara.insertAdjacentElement("afterend",btn6);



//removeElement
//>removeChild()
let img= document.querySelector("img")
body.removeChild(img); //it remove the image of spider man

//>remove()
let para= document.querySelector("p");
para.remove(); //it remove the paragraph

// body.remove();//it remove hole body...