let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    let item = document.createElement("li");
    item.innerText = inp.value;
    ul.appendChild(item);
    inp.value = "";

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");
    item.appendChild(delBtn)
});

ul.addEventListener("click",function(event){
    // console.dir(event.target);
    // console.log(event.target.nodeName);

    if(event.target.nodeName=="BUTTON"){
        let listItem= event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});

// let delBtns = document.querySelectorAll(".delet");

// for (delBtn of delBtns) {
//     delBtn.addEventListener("click", function () {
//         let delItem = this.parentElement;
//         console.log(delItem);
//         delItem.remove();
//     })
// };

