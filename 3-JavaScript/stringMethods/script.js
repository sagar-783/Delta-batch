//trim method
let val="    hello   "
console.log(val.trim());
console.log(val);
 let password = "sagar";
 let newPassword= password.trim();
 console.log(newPassword);
 console.log(password);

 //toUpperCase,toLowerCase methods
 let name="Saagar Mahapatra";
 console.log(name.toUpperCase());
 console.log(name.toLowerCase());
 
 //indexOf method
let msg= "i love coding";
let newMsg = msg.indexOf("love");
console.log(newMsg);
console.log(msg.indexOf("z"));
console.log(msg.indexOf("o"));

//lastIndexof method
console.log(msg.lastIndexOf("o"));

//method chaning
let msg1= "    hey i am sagar    ";
console.log(msg1);
// let newMsg1 = msg1.trim();
// console.log("after trim :",newMsg1);
// newMsg1= newMsg1.toUpperCase();
// console.log(`after upper case ${newMsg1}`);
let newMsg1 =msg1.trim().toUpperCase();
console.log(newMsg1);

//scile method
let str = "hello guys"
console.log(str.slice(0,4));
console.log(str.slice(3,str.length));
console.log(str.slice(6));
console.log(str.slice(-4));

//replace method
let srt="i love coding and love eating also love to sleep and i love web deveoplment"
console.log(srt.replace("love","do"));
console.log(srt.replaceAll("love","do"));

//repeat method
console.log(srt.repeat(5));

//charAt method
console.log(srt.charAt(0));

//spilt
console.log(srt.split([]));
let newsrt = srt.split(" ");
console.log(newsrt[1]);

//pratics question
let qus="   hepl! "
console.log(qus.trim().toUpperCase());

let qus2 ="Apna College"
console.log(qus2.slice(5,13).replace("l","t"));


















