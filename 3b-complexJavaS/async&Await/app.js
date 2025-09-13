// async function
// async function greet() {
//     // throw "weak connection";
//     return "hello";
// }

// greet().then((res) => {
//     console.log("promise was succusful");
//     console.log(res);
// }).catch((res) => {
//     console.log("promise was rejected");
//     console.log(res);
// })

// // arrow function

// let demo = async ()=>{
//     return 5;
// }

// console.log(demo());


//await keyword

// function getNum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//         }, 1000)
//     })

// }

// async function demo() {
//     await getNum();
//     await getNum();
//     await getNum();
//     await getNum();

// }

// console.log(demo());


let h1= document.querySelector("h1");

function changeColor(color,dealy){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color was changed");
        },dealy)
    })
}

async function color(){
      await changeColor("red",1000);
      await changeColor("green",1000);
      await changeColor("blue",1000);
      await changeColor("black",1000);
      await changeColor("brown",1000);
}

// console.log(color());

