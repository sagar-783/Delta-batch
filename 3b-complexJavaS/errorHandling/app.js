let h1= document.querySelector("h1");

function changeColor(color,dealy){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let num= Math.floor(Math.random()*5)+1;
            if(num>3){
                reject("promise rejected")
            }
            h1.style.color=color;
            console.log(`${color} was changed`);
            resolve("color was changed");
        },dealy)
    })
}

async function color(){
      try {
        await changeColor("red",1000);
      await changeColor("green",1000);
      await changeColor("blue",1000);
      await changeColor("black",1000);
      await changeColor("brown",1000);
      } catch (error) {
        console.log("error was cought");
        
        console.log(error);
        
      }

      let num=5;
      console.log(num);
      console.log("new number is :",num*2);
      
}

console.log(color());
