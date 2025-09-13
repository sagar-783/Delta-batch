// let h1= document.querySelector("h1");

// function changeColor(color,dealy,nextChangeColor){
//       setTimeout(()=>{
//         h1.style.color=color;
//         if(nextChangeColor) nextChangeColor();
//       },dealy)
// }

// changeColor("red",1000,()=>{
//     changeColor("orange",1000,()=>{
//         changeColor("blue",1000,()=>{
//             changeColor("pink",1000,()=>{
//                  changeColor("brown",1000)
//             })
//         })
//     })
// })


function savetoDatabase(data, succes, failer) {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
        succes();
    } else {

        failer();
    }
}

savetoDatabase("sagar", () => {

    console.log("success: data was saved");

    savetoDatabase("rima", () => {

        console.log("success2: data2 was saved");

        savetoDatabase("love", () => {

            console.log("success3: data3 was saved");

            savetoDatabase("marrige", () => {

                console.log("success4: data4 was saved");

            }, () => {

                console.log("failure4: weak connection . data was not saved..");

            })
        }, () => {

            console.log("failure2: weak connection . data was not saved..");

        })

    }, () => {

        console.log("failure2: weak connection . data was not saved..");

    })

}, () => {

    console.log("failure: weak connection . data was not saved..");

})