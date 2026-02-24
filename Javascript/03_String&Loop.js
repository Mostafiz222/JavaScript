//loop
for(let i=0;i<5;i++){
    console.log("Hello");
}
let sum=0;
for(let i=1;i<=5;i++){
    sum+=i;
}
console.log(sum);
let i=0;
while(i<5){
    console.log("hello");
    i++;
}
do{
    console.log("Hi!")
    i++;
}
while(i>10)
let str="Artificial";
for(let val of str){
    console.log(val);
}
const student={
    name:"Rahul",
    age:20,
    cg:3.5
};
for(let val in student){
    console.log(val," ",student[val]);
}
// let a=50;
// while(prompt("Enter a value")!=a){
//     console.log("try again");
// }
// console.log("Congrats!");

let a=str.length;
console.log(a);
console.log(str[3]);
//template literals;
let s=`special kind of string`;
console.log(s);
let obj={
    item:"Pen",
    price:100
};
console.log("the cost of" ,obj.item,"is taka",obj.price);
let b=`the cost of ${obj.item} is taka ${obj.price}`; 
console.log(b);
console.log("artificial\nintelligence");
str="Artificial Intelligence";
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.trim());//remove external white space;
console.log(str.slice(2,7));
console.log(str.slice(5));
console.log(str.replace("fi","ki"));
console.log(str.charAt(5));
//string is immutable.Need to store in new string if needed;
str[0]='k';
console.log(str);//not changed;
str=str.replace("A","K");
console.log(str);
//example;
let user=prompt("Enter Name: ");
let u="@"+user+user.length;
console.log(u);