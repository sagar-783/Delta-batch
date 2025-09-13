// for(let i=1; i<=5; i++){
//     console.log(i); 
// }
// // print Odd number
// console.log("odd number");

//  for(let i=1;i<=15;i=i+2){
//     console.log(i);  
//  }

//  // print even number

// console.log("even number");
// for(let i=2;i<=10;i=i+2){
//     console.log(i);
// }
// console.log("backword");
// for(let i=20;i>=1;i=i-2){
//     console.log(i);
// }

// // 5table 
// let n=5;
// for(let i=1;i<=10;i++){
//     let m=n*i;
//     console.log(`5*${i}=${m}`);
// }

// let num= 7;
// num=parseInt(num)
// console.log("table of the number is");
// for(let i=num;i<=num*10;i=i+num){
//     console.log(i);
// }
// //while loops

// let i=0;
// while (i<=20) {
//     console.log(i);
//     i++
// }
// // pratics

// // const favMovei ="salar";
// // let guess=prompt("guess my the fav movei");
// // while(guess!=favMovei){
// //     if ((guess=="quit")) {
// //         console.log("You quit");
// //         break; 
// //     }
// //     prompt("wrong!! plaese try again..")
// // }
// // if(guess==favMovei){
// //     console.log("congaralution!!!");
// // }
    

// // Breke key word 
// let j=1;
// while(j<=5){
//     if(j==4){
//         break;
//     }
//     console.log(j);
//     j++;
// }

// //Loops with arrays
// let fruit=["aaple","banana","carry","dryfruit","mango","orange"];
// console.log("hyy");

// for(let i=1;i<fruit.length;i++){
//     console.log(i,fruit[i]);
// }
// for(let i=fruit.length-1;i>=0;i--){
//     console.log(i,fruit[i]);
// }

// let heros=[["ironman","thor","hulk"],["superman","wonder man","flash"]];
// for(let i=0;i<heros.length;i++){
//     console.log(i ,heros[i]);
//     for(let j=0; j<heros[i].length;j++){
//         console.log(`${j} ${heros[i][j]}`);   
//     }
    
// }

// let student = [["sagar",79],["rima",82],["sanjana",74]];
// for(let i=0;i<student.length;i++){
//     console.log(`studentn number #${i+1} ${student[i]}`);
//     for(let j=0;j<student[i].length;j++){
//         console.log(`${student[i][j]}`);
        
//     }
// }

// // for of loops
// let animals=["tiger","lion","dear","beer"];
// for(animal of animals){
//     console.log(animal);
// }
// for(char of "sagar"){
//     console.log(char);
    
// }

// let superhero = [["ironman","hulk","spiderman"],["wonda","blackwod","marvel"]];
// for(list of superhero){
//     console.log(list);
    
//     for(hero of list){
//         console.log(hero);
        
//     }
// }

//Pratis question

let arr=[1,2,3,4,5,6,2,3]
let num=2;
for(let i=0;i<arr.length;i++){
    if(num==arr[i]){
        arr.splice(i,1)
    }
}
console.log(arr);

let num1=287134;
 

