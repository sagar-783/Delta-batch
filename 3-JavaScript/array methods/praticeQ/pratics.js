let num = [7,9,2,1,0,3]; //here n=4 last 4number
num.splice(4,2);
console.log(num);

let num1 = [7,9,2,1,0,3];//here n=3 1st 3number
num1.splice(0,3);
console.log(num1);

let str = "";
if (str.length=0) {
    console.log(`string is  empty`);   
} else{
    console.log(`string is not empty`);    
}

let srt1= "sagaR maHapatra";
let idx = 4;
if(srt1[idx]==srt1[idx].toLowerCase()){
    console.log("character is lower case");
} else{
    console.log("character is not lower case");   
}

// let strp= prompt("enter the string:");
// console.log(`orignal string is ${strp}`);
// console.log(`sting whitout space: ${strp.trim()}`);

let arr=[3,2,"rima",143,"sagar"];
let ele=1432;
if (arr.indexOf(ele)!=-1) {
    console.log("element is present");
    
} else{
    console.log("element is not present");
}


//> method pratice
//>Q1
let ary=[1,2,3,4,5];
let suqar=ary.map((el)=>{
    return el*el;
});

let sum=ary.reduce((res,el)=>{
    return res+el;
});

console.log(suqar);
console.log(sum);

let avg=sum/ary.length;
console.log(avg);


//>Q2
let plus=ary.map((el)=>{
    return el+5;
});
console.log(plus);

//>Q3
let strArr=["sagar","rima","sanjana","papuni"];
let upp=strArr.map((str)=>{
    return str.toUpperCase();
});
console.log(upp);


//>Q4
function  doubleAndReturnArgs(arr,...args){
    console.log(arr);
     console.log(args.map((el)=>{
        return el*2;
    }));
     
};
doubleAndReturnArgs(2,2,3,4);

const douleAndagru=(ary,...args)=>[
    ary,
    ...args.map((el)=>el*2)
];
console.log(douleAndagru(2,3,2,2));


//>Q5
const mergeObjects=(obj1,obj2)=>({...obj1,...obj2});
console.log(mergeObjects({a:1,b:2,c:3},{x:5,y:6,z:7}));

 






