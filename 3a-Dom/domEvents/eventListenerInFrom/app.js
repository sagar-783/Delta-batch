let form1= document.querySelector("#form1");
form1.addEventListener("submit",function(event){
    event.preventDefault();
    alert("from submited");
    console.log("submited");
});
let form2= document.querySelector("#form2");
form2.addEventListener("submit",function(event){
    event.preventDefault();
    let inp=document.querySelector("#input")
    console.dir(inp);
    console.log(inp.value);
});

let form3 = document.querySelector("#form3")
form3.addEventListener("submit",function(event){
    event.preventDefault();

    let user= document.querySelector("#user");
    let pass= document.querySelector("#pass");

    console.log("userName:",user.value);
    console.log("Password:",pass.value);
    alert(`Hi ${user.value} your password set to ${pass.value}`)
});
let form4 = document.querySelector("#form4")
form4.addEventListener("submit",function(event){
    event.preventDefault();

    let user= this.elements[0];
    let pass= this.elements[1];

    console.log("userName:",user.value);
    console.log("Password:",pass.value);
    alert(`Hi ${user.value} your password set to ${pass.value}`)
});