let btn=document.querySelector("button");
btn.addEventListener("click",async ()=>{
    let fact=  await getFacts();    
    let p= document.querySelector("#result");
    p.innerText=fact;
})
let url = "https://catfact.ninja/fact";
async function getFacts() {
    try{
      let res= await axios.get(url)
     return res.data.fact;
      
    }catch(err){
       console.log(err);
       return "no facts found!!"
    }
}


let btn2=document.querySelector("#btn2");
btn2.addEventListener("click", async ()=>{
    let pic= await getPic();
    console.log(pic);
    let img= document.querySelector("#pic");
    img.setAttribute("src",pic)
})

let url2 ="https://dog.ceo/api/breeds/image/random";

async function getPic() {
    try {
         let res = await axios.get(url2);
         return res.data.message;
         
    } catch (err) {
        console.log(err);
        return "pic not found"
    }
}


//axiso with header
let btn3= document.querySelector("#btn3");
btn3.addEventListener("click",async ()=>{
    let joke = await getJoke();
   let para= document.querySelector("#joke");
   para.innerText=joke;
    
})



let url3= "https://icanhazdadjoke.com/";

async function getJoke() {
  try {
    let config ={headers:{Accept:"application/json"}};
    let res = await axios.get(url3,config);
   return res.data.joke;
    
  } catch (err) {
    console.log("err",err);
    
  }   
}

console.log(getJoke());




