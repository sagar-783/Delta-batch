let inp = document.querySelector("input");
inp.addEventListener("keydown",function(event){
    console.log(event.key);
    console.log(event.code);
    console.log("key was pressed!!");
});

let game=document.querySelector("#game");
game.addEventListener("keydown",function(event){
      console.log(event.code);
      if(event.code=="ArrowDown"){
        console.log("character move down");
      }else if(event.code=="ArrowUp"){
        console.log("character move forward");
      }else if(event.code=="ArrowRight"){
        console.log("character move right");
      }else if(event.code=="ArrowLeft"){
        console.log("character move left");
      }
});