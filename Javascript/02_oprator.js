console.log("this is comment");
//this is comment;
let a=5;
let b=3;
console.log(a," ",b);
console.log("a+b=",a+b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b);
console.log("a**b=",a**b);
a++,b--;
console.log(a," ",b);
//++a print(a+1)
//a++ print(a),print (a+1) in next  line;
let m=5;
let n=5;
console.log("m==n",m,n,m==n);
let p="5";
console.log("p==n",p,n,p==n);
console.log("m===n",m,n,m===n);
console.log("p===n",p,n,p===n);//check data type too; 
let age=18;
if(age>=18){
    console.log("can vote");
}
else{
    console.log("can't vote");
}
if(age%2===0){
    console.log("Even");
}
else console.log("Odd");
age>=18?console.log("Adult"):console.log("Not adult");
// let Name=prompt("Enter name");
// console.log(Name);
//practice:input a number,is it multiple of five?
let k=prompt("Enter a value");
if(k%5===0)console.log("Yes,Multiple of 5");
else console.log("Not multiple of 5");