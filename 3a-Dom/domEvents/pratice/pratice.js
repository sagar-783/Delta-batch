let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();
});

let inp = document.querySelector("input");
inp.addEventListener("keypress", function () {
    console.log("key was pressed");
});

let btn = document.querySelector("button");
btn.addEventListener("mouseout", () => {
    console.log("mouse out");
});

let btn2 = document.createElement("button");
btn2.innerText = "click me!!";
let body = document.querySelector("body").insertAdjacentElement("afterend", btn2);

btn2.addEventListener("click", () => {
    btn2.style.backgroundColor = "green";
    btn2.style.color = "white";
});

let input = document.querySelector("#text");
let h2 = document.querySelector("h2");
input.addEventListener("input", () => {
    console.log(input.value);
    h2.innerText = input.value;
});