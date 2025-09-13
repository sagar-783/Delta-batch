let btns= document.querySelectorAll("button");
for(btn of btns){
    btn.addEventListener("click",()=>{
        alert("hello")
    });
    btn.addEventListener("click",sayName)
}

function sayName(){
    alert("sagar")
};

let p=document.querySelector("p");
p.addEventListener("click",()=>{
    console.log("paragraph was clicked"); 
});

let box= document.querySelector(".box");
box.addEventListener("mouseenter", function(){
    console.log("mouse inside the box");
    
})