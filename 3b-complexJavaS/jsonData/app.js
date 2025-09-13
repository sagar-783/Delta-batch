//json string to javascript Obj
let jsonData = '{"fact":"Cats must have fat in their diet because they cant produce it on their own.","length":76}';
let validRes=JSON.parse(jsonData);
console.log(validRes);
console.log(validRes.fact);

//java script obj to json string
let student={
    name:"sagar",
    age:23,
    love:"rima"
}

console.log(JSON.stringify(student));


