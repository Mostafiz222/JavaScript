function myfunction(){
    console.log("we are learing js");
}
myfunction();
function hey(arg){
    console.log(arg);
}
hey(2);
function sum(a,b){
    let s=a+b;
    return s;
}
let k=sum(5,6);
console.log(k);
//arrow function//compact way of writting function;
const arrowsum=(a,b)=>{
    return a+b;
};
console.log(arrowsum(5,100));
function vowel(str){
    let k=0;
    for(ele of str){
        if(ele=='a'|| ele=='e'|| ele=='i' || ele=='o' || ele=='u'){
            k++;
        }
    }
    return k;
}
console.log("number of vowel",vowel("mostafiz"));
const vow=(str)=>{
    let k=0;
    for(ele of str){
        if(ele=='a'|| ele=='e'|| ele=='i' || ele=='o' || ele=='u'){
            k++;
        }
    }
    return k;
};
console.log(vow("rahaman"));
// a call back function is a function passed as an argument to another function
let str=["a","b","c"];
str.forEach((val,idx,str) => {
    console.log(val,idx,str);
});
//foreach=>higher order function/method
let arr=[1,3,4,5];
let sqr=(num)=>{
    console.log("squar of ",num,"is",num*num);
};
arr.forEach(sqr);
//Map=>crates a new arrry with the results of some operations/ 
// the value its callback returns are used for new array.
let num=[13,24,5445];
let newa=num.map(val=>{
    return val*2;
});
console.log(num);
console.log(newa);
let narr=num.filter(val=>{
    return val%2==0;
});
console.log(narr);
//reduce method;
let f=num.reduce(( res,cur)=>{
    return res+cur;
});
console.log(f);