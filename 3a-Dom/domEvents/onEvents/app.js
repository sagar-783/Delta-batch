//onclick
//>onclick with function
let btn = document.querySelector("button");
console.dir(btn);
btn.onclick=function(){
    alert("hey dere!!1");
}

//>onclick with function name
let btn2= document.querySelector("#btn2");
function sayHello(){
    alert("hello!!");
}
btn2.onclick=sayHello;

//>onclick for multiple buttons
let btns= document.querySelectorAll(".mbtn");
function multipleBtn(){
    alert("wlecome");
};
for(btn of btns){
    btn.onclick=multipleBtn;
};


//onmouseenter
for(btn of btns){
   btn.onmouseenter=function(){
    console.log("mouse was entered");
   }
};

//dblclick
let dbl=document.querySelector("#dbl");
dbl.addEventListener("dblclick",()=>{
    console.log("you double click me !!!");
    
});
