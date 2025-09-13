function dataSave(data){
  return new Promise((resolve,reject)=>{
   let internetSpeed= Math.floor(Math.random()*10)+1;
   if(internetSpeed>4){
    resolve("data was saved");
   }else {
    reject("fail weak internet connection");
   }
  })
};

//  dataSave("hello").then(()=>{
//     console.log("data1 was saved : promise was resolved");
//     dataSave("sagar").then(()=>{
//             console.log("data2 was saved : promise was resolved");
//             dataSave("rima").then(()=>{
//                        console.log("data3 was saved : promise was resolved");
//             })
//     })
// })
// .catch(()=>{
//     console.log("faild: weak connection ");
// })

dataSave("hello").then((result)=>{      //here the massage we pass in the resolve this the result
    console.log("data1 was saved..");
    console.log("result of promise",result);
    
    return dataSave("sagar");
})
.then((result)=>{
     console.log("data2 was saved..");
     console.log("result of promise",result);
     return dataSave("rima");
})
.then((result)=>{               
     console.log("data3 was saved..");
     console.log("result of promise",result);
})
.catch(()=>{
    console.log("faild: weak connection ");
    
})




//await use

// async function getData() {
//    await dataSave("sagar");
//    await dataSave("rima");
//    await dataSave("love");
//    await dataSave("risa");
// }

// console.log(getData());
