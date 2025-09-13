let form = document.querySelector("form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
});

let user = document.querySelector("#user");

user.addEventListener("change", function () {
    console.log("change event");
    console.log("Final value=", user.value);
});
user.addEventListener("input", function () {
    console.log("inpute event");
    console.log("Final value=", this.value);
});

let text = document.querySelector("#text");
let para = document.querySelector("p");
let btn = document.querySelector("button");
text.addEventListener("input", () => {
    console.log(text.value);
    para.innerText = text.value;
});

btn.addEventListener("click", function () {
    text.addEventListener("change", function () {
        console.log(text.value);
        para.innerText = text.value;
    })
});

