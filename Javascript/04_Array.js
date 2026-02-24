///Array.
let k=[1,3,5,6];
console.log(k);
console.log(k.length);
let str=["thor","ironman","batman","captain"];
for(let i=0;i<str.length;i++){
    console.log(str[i]);
}
for(let element of str){
    console.log(element);
}
//find avg marks;
let sum=0;
for(let element of k){
    sum+=element;
}
console.log("Avg of k",sum/k.length);
//discount;
let price=[120,300,351,45];
console.log("before discount",price);
for(let i=0;i<price.length;i++){
    price[i]=price[i]-price[i]*(10/100);
}
console.log("after discount",price);
str.push("tomato");
for(let element of str){
    console.log(element);
}
str.push("potato","vegetable");
console.log(str);
let p=str.pop();
console.log(p);
console.log(str);
console.log(price.toString());
console.log(price);
let a=["a","b","c"];
let b=["c","d"];
let d=(a).concat(b);
console.log(d);
a.unshift("hello");//push front;
console.log(a);
a.shift();
console.log(a);//pop_front;
console.log(str.slice(2,4));
let arr=[1,2,3,4,5,6,7,8];
console.log("before splice",arr);
arr.splice(2,2,100,200,300);
console.log("after splice",arr);