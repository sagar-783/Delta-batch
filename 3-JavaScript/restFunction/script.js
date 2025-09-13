//Rest()...
function collcet(...args){
    for(let i=0; i<args.length;i++){
        console.log("you give us:",args[i]);   
    }
};
collcet(1,2,3,4,5,55);

//> inbuilt array
function show(a,b,c,d){
    console.log(arguments);
};
show(1,2,3,4);

//>without any para meter or arguments
function show1(){
    console.log(arguments);
    console.log(arguments.length);
    // arguments.push(1)// error
};
show1(1,2,3,4,4,5);

//to solve we use rest 
function sum(...args){
    return args.reduce((sum,el)=>{
        return sum+el;
    })
};
console.log(sum(1,2,3,4));

function min(msg,...agrs){
    console.log(msg);
    return agrs.reduce((min,el)=>{
        if(min<el){
            return min;
        }else{
            return el;
        }
    })
};
console.log(min("sagar",1,31,122,341,3,424,1434,20));




