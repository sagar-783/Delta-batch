let url = "https://catfact.ninja/fact";

// fetch(url).then((res)=>{
//    return res.json();
// }).then((data)=>{
//     console.log("Data1",data.fact);
//     return fetch(url)
// }).then((res)=>{
//     return res.json();
// }).then((data)=>{
//     console.log("Data2",data.fact);

// })
// .catch((err)=>{
//     console.log("ERROR",err);
// })


// console.log("dvnh");


//fetch with async and await

async function getFacts() {
    try {
        let res = await fetch(url);
        let data1 = await res.json()
        console.log(data1.fact);
        console.log(data1.length);

        let res2 = await fetch(url);
        let data2 = await res2.json()
        console.log(data2.fact);
        console.log(data2.length);

    } catch (err) {
        console.log("Error _", err);
    }
  console.log("byyyy");
  
}

getFacts();
