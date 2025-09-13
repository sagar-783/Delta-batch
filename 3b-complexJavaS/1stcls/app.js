// let h1 = document.querySelector("h1");

// function changeColor(color, dealy) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = color;
//             resolve("color was changed");
//         }, dealy)
//     })
// }

// changeColor("red", 1000).then((er) => {
//     console.log("red color was completed");
//     console.log(er);
//     return changeColor("blue", 1000);
// }).then((er) => {
//     console.log("blue color was completed");
//     console.log(er);
//     return changeColor("green", 1000);
// })
//     .then((er) => {
//         console.log("green color was completed");
//         console.log(er);
//         return changeColor("brown", 1000);
//     }).then((er) => {
//         console.log("brown color was completed");
//         console.log(er);
//     })



// function saveData(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;
//         if (internetSpeed > 4) {
//             resolve("data save succesfully");
//         } else {
//             reject("weak connection!!!")
//         }
//     })
// }

// saveData("sagar").then((result) => {
//     console.log("data1 saved");
//     console.log(result);
//     return saveData("rima");
// }).then((result) => {
//     console.log("data2 saved");
//     console.log(result);
//     return saveData("love");
// }).then((result) => {
//     console.log("data3 saved");
//     console.log(result);
// }).catch((err)=>{
//     console.log("weak connection!!!");
//     console.log(err);  
// })



let h1 = document.querySelector("h1");

function changeColor(color,dealy){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color was changed")
        },dealy)
    })
}

changeColor("red",1000).then((res)=>{
         console.log(res);   
         return changeColor("blue",1000)    
}).then((res)=>{
         console.log(res);   
         return changeColor("green",1000)    
}).then((res)=>{
         console.log(res);   
         return changeColor("white",1000)    
}).then((result)=>{
      console.log(result);
}).catch(()=>{
    console.log("faild");
})