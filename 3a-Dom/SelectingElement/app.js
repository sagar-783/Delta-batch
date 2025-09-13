//get selected By there Id
//>getElementById()

console.log(document.getElementById("mainImg"));
let obj=document.getElementById("mainImg");
console.dir(mainImg);
console.dir(obj);
// console.log(obj.src=".//Acsset/img1.jpg");
// obj.src=".//Acsset/img1.jpg"


//>getElementsByClassName()

let smallImg=document.getElementsByClassName("oldImg");
for(let i=0; i<smallImg.length;i++){
    // console.log(smallImg[i]);
    // smallImg[i].src=".//Acsset/Web_of_Spider-Man_Vol_1_129-1.png";
    console.log(`value of img on${i} is changed`);
};


//>getElementByTagName
let para= document.getElementsByTagName("P");
for(let i=0;i<para.length;i++){
    console.dir(para[i])
    // para[i].id="std";
};
console.dir(document.getElementsByTagName("div")[1]);


//>querySelector()

console.dir(document.querySelector("p"));
console.dir(document.querySelector("#mainImg"));
console.dir(document.querySelector(".oldImg"));
console.dir(document.querySelector("div a"));


//>querySelectorAll()
console.dir(document.querySelectorAll("p"));
console.dir(document.querySelectorAll("#mainImg"));// not usecase
console.dir(document.querySelectorAll(".oldImg"));
console.dir(document.querySelectorAll("div a"));



