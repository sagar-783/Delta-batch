// let url = "http://universities.hipolabs.com/search?name=";
// let btn = document.querySelector("button");
// btn.addEventListener("click", async () => {
//     let country = document.querySelector("input").value;
//     console.log(country);

//    let colArr=await getClg(country);
//    show(colArr);
// })

//  function show(colArr) {
//     let list = document.querySelector("#list");
//     list.innerText="";
//     for (colloge of colArr) {
//         console.log(colloge.name);
//         let li = document.createElement("li");
//         li.innerText= colloge.name;
//         list.appendChild(li);
//     }
// }

// async function getClg(country) {
//     try {

//         let res = await axios.get(url + country);
//         return res.data ;

//     } catch (err) {
//         console.log("error:", err);
//         return []

//     }
// }



let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    console.log(country);

    let colArr = await getColloge(country);
    show(colArr)

})

function show(colArr) {
    let list = document.querySelector("#list");
    list.innerText = "";
    for (colloge of colArr) {
        console.log(colloge.name);
        let li = document.createElement("li");
        li.innerText = colloge.name;
        list.appendChild(li);

    }
}

async function getColloge(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;

    } catch (error) {
        console.log("error", error);
        return [];
    }
}



