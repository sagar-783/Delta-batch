function sum(a,b=2){
    console.log(a+b);   
};

sum(1);
sum(2,6);

function sum2(a=2,b){
    console.log(a+b); 
};
sum2(2);//  output-NAn
sum2(3,5);