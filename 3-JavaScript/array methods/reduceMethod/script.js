let num=[1,2,3,4,5];
let sumVal=num.reduce((res,el)=>{
    console.log(res);
    return res+el;
});
console.log(sumVal);

let mulVal=num.reduce((res,el)=>{
    console.log(res);
    return res*el;
});
console.log(mulVal);

//finding maximum in an array
let arr=[2,3,4,45,5,6,3,0,23,44,2,122];
let maxNum= arr.reduce((max,el)=>{
    if(el<max){
        return max;
    }else{
        return el;
    }
});
console.log(maxNum);

//finding minimum number
function getMin(arr){
    let minNum=arr.reduce((min,el)=>{
    if(el>min){
        return min;
    }else{
        return el;
    }
});
return minNum;
};
console.log(getMin(arr));






