let btn =document.querySelector("button");
btn.addEventListener("click",function(event){
    console.log(event);
    console.log(event.type);
    console.log("button clicked");
});

let btn2 =document.querySelector("#dbl");
btn2.addEventListener("dblclick",function(event){
    console.log(event);
    console.log(event.type);
    console.log("button clicked");
});